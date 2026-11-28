/**
 * Terminal node.
 *
 * The appearance follows the persisted `active` flag rather than hits: an active node keeps its
 * lit core and glow while damaged, and a regrowing node stays dimmed until it activates.
 */

const isActive = ({ state: { active } }) => !!active;

export default {
    calculations: [
        {
            id: 'texture',
            props: ['active'],
            func: ({ state: { active } }) => (active ? 'terminalNode-active' : 'terminalNode'),
        },
    ],
    processors: [
        {
            type: 'sprite',
            props: ['active'],
            payload: {
                id: 'node',
                texture: { $calc: 'texture' },
                width: 100,
                height: 100,
            },
        },
        {
            type: 'sprite',
            layer: 'lighting',
            once: true,
            props: ['active'],
            when: isActive,
            payload: {
                id: 'glowCore',
                texture: 'glow',
                width: 100,
                height: 100,
                tint: 0xFFFFFF,
            },
        },
        {
            type: 'sprite',
            layer: 'lighting',
            once: true,
            props: ['active'],
            when: isActive,
            payload: {
                id: 'glowHalo',
                texture: 'glow',
                width: 300,
                height: 300,
                tint: 0xFFFFFF,
                alpha: 0.5,
            },
        },
    ],
    zIndex: 2,
};
