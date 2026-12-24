// https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/main/js/ui/scripting.js

// This module provides functionality for driving the shell user interface
// in an automated fashion. The primary current use case for this is
// automated performance testing (see runPerfScript()), but it could
// be applied to other forms of automation, such as testing for
// correctness as well.
//
// When scripting an automated test we want to make a series of calls
// in a linear fashion, but we also want to be able to let the main
// loop run so actions can finish. For this reason we write the script
// as an async function that uses await when it wants to let the main
// loop run.
//
//    await Scripting.sleep(1000);
//    main.overview.show();
//    await Scripting.waitLeisure();
//

/**
 * Used within an automation script to pause the the execution of the
 * current script for the specified amount of time. Use as
 * 'yield Scripting.sleep(500);'
 *
 * @see https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/main/js/ui/scripting.js#L38
 * @since 50
 *
 * @param {number} milliseconds - number of milliseconds to wait
 * @returns {Promise} that resolves after @milliseconds ms
 */
export function sleep(milliseconds: number): Promise<void>;

/**
 * Used within an automation script to pause the the execution of the
 * current script until the shell is completely idle. Use as
 * 'yield Scripting.waitLeisure();'
 *
 * @see https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/main/js/ui/scripting.js#L54
 * @since 50
 *
 * @returns {Promise} that resolves when the shell is idle
 */
export function waitLeisure(): Promise<void>;

/**
 * createTestWindow:
 *
 * Creates a window using gnome-shell-perf-helper for testing purposes.
 * While this function can be used with yield in an automation
 * script to pause until the D-Bus call to the helper process returns,
 * because of the normal X asynchronous mapping process, to actually wait
 * until the window has been mapped and exposed, use waitTestWindows().
 *
 * @see https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/main/js/ui/scripting.js#L102
 * @since 50
 *
 * @param {object} params options for window creation.
 * @param {number} [params.width=640] - width of window, in pixels
 * @param {number} [params.height=480] - height of window, in pixels
 * @param {boolean} [params.alpha=false] - whether the window should have an alpha channel
 * @param {boolean} [params.maximized=false] - whether the window should be created maximized
 * @param {boolean} [params.redraws=false] - whether the window should continually redraw itself
 * @returns {Promise}
 */
export function createTestWindow(
    params: Partial<{
        width: number;
        height: number;
        alpha: boolean;
        maximized: boolean;
        redraws: boolean;
        textInput: boolean;
    }>
): Promise<void>;

/**
 * waitTestWindows:
 *
 * Used within an automation script to pause until all windows previously
 * created with createTestWindow have been mapped and exposed.
 *
 * @see https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/main/js/ui/scripting.js#L127
 * @since 50
 */
export function waitTestWindows(): Promise<void>;

/**
 * destroyTestWindows:
 *
 * Destroys all windows previously created with createTestWindow().
 * While this function can be used with yield in an automation
 * script to pause until the D-Bus call to the helper process returns,
 * this doesn't guarantee that Mutter has actually finished the destroy
 * process because of normal X asynchronicity.
 *
 * @see https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/main/js/ui/scripting.js#L143
 * @since 50
 */
export function destroyTestWindows(): Promise<void>;

/**
 * disableHelperAutoExit:
 *
 * Don't exit the perf helper after running the script. Instead it will remain
 * running until something else makes it exit, e.g. the Wayland socket closing.
 *
 * @see https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/main/js/ui/scripting.js#L154
 * @since 50
 */
export function disableHelperAutoExit(): Promise<void>;

/**
 * defineScriptEvent:
 *
 * Convenience function to define a zero-argument performance event
 * within the 'script' namespace that is reserved for events defined locally
 * within a performance automation script
 *
 * @see https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/main/js/ui/scripting.js#L169
 * @since 50
 *
 * @param {string} name The event will be called script.<name>
 * @param {string} description Short human-readable description of the event
 */
export function defineScriptEvent(name: string, description: string): void;

/**
 * scriptEvent:
 *
 * Convenience function to record a script-local performance event
 * previously defined with defineScriptEvent
 *
 * @see https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/main/js/ui/scripting.js#L182
 * @since 50
 *
 * @param {string} name Name registered with defineScriptEvent()
 */
export function scriptEvent(name: string): void;

/**
 * collectStatistics
 *
 * Convenience function to trigger statistics collection
 *
 * @see https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/main/js/ui/scripting.js#L191
 * @since 50
 */
export function collectStatistics(): void;

/**
 * @see https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/main/js/ui/scripting.js#L318
 * @since 50
 */
export interface PerfMetric {
    /** A human readable description of the metric. */
    description: string;
    /**
     * A string representing the units of the metric.
     *
     * It has the form '<unit> <unit> ... / <unit> / <unit> ...'.
     * Certain unit values are recognized: s, ms, us, B, KiB, MiB.
     * Other values can appear but are uninterpreted.
     * Examples 's', '/ s', 'frames', 'frames / s', 'MiB / s / frame'
     */
    units: string;
    /** The computed value of the metric */
    value: number;
}

/**
 * A perf script defined as a Javascript module with specified contents.
 *
 * @see https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/main/js/ui/scripting.js#L318
 * @since 50
 */
export interface PerfScriptModule {
    /**
     * Called as a generator to automate a series of actions.
     * These actions will trigger performance events and the script
     * can also record its own performance events.
     */
    run(): Promise<void> | void;

    /** Optional: Called after `run` and all event logs. */
    finish?(): void;

    /**
     * A record of Metrics that is filled in by
     * {@link finish} and event handlers.
     *
     * Each property of this object represents an individual metric.
     * The name of the property is the name of the metric,
     * the value of the property is a {@link PerfMetric} object.
     */
    METRICS?: Record<string, PerfMetric>;

    /**
     * After {@link run},
     * the recorded event log is replayed using handler functions
     * within the module.
     * The handler for the event 'foo.bar' is called foo_bar().
     */
    [event_handler: `${string}_${string}`]: (time: number, arg: unknown) => void;
}

/**
 * runPerfScript
 *
 * Runs a script for automated collection of performance data. The
 * script is defined as a Javascript module with specified contents.
 *
 * First the run() function within the module will be called as a
 * generator to automate a series of actions. These actions will
 * trigger performance events and the script can also record its
 * own performance events.
 *
 * Then the recorded event log is replayed using handler functions
 * within the module. The handler for the event 'foo.bar' is called
 * foo_bar().
 *
 * Finally if the module has a function called finish(), that will
 * be called.
 *
 * The event handler and finish functions are expected to fill in
 * metrics to an object within the module called METRICS. Each
 * property of this object represents an individual metric. The
 * name of the property is the name of the metric, the value
 * of the property is an object with the following properties:
 *
 *  description: human readable description of the metric
 *  units: a string representing the units of the metric. It has
 *   the form '<unit> <unit> ... / <unit> / <unit> ...'. Certain
 *   unit values are recognized: s, ms, us, B, KiB, MiB. Other
 *   values can appear but are uninterpreted. Examples 's',
 *   '/ s', 'frames', 'frames / s', 'MiB / s / frame'
 *  value: computed value of the metric
 *
 * The resulting metrics will be written to `outputFile` as JSON, or,
 * if `outputFile` is not provided, logged.
 *
 * After running the script and collecting statistics from the
 * event log, GNOME Shell will exit.
 *
 * @param {PerfScriptModule} scriptModule module object with run and
 *   finish functions and event handlers
 * @param {string} outputFile path to write output to
 *
 * @see https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/main/js/ui/scripting.js#L360
 * @since 50
 */
export function runPerfScript(scriptModule: PerfScriptModule, outputFile: string): void;
