/**
 * A custom TreeNode component.
 * @extends {RcTreeNode} TreeNode from the rc-tree library.
 */
export default class TreeNode {
    /**
     * Override the main node text elements.
     */
    renderSelector: () => any;
    /**
     * Render the LevelsButtons component if this node
     * is a collapsed level zero node.
     */
    renderLevels: () => any;
    /**
     * Override the switcher element.
     */
    renderSwitcher: () => any;
    /**
     * Override main render function,
     * to enable overriding the sub-render functions
     * for switcher, selector, etc.
     */
    render(): any;
}
//# sourceMappingURL=TreeNode.d.ts.map