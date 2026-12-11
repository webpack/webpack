## tokenizes: tokens

```
name[0,1] ?.[1,3] name[3,4] ;[4,5] name[6,7] ?.[7,9] [[9,10] name[10,11] ][11,12] ;[12,13] name[14,15] ?.[15,17] ([17,18] )[18,19] ;[19,20] ([21,22] name[22,23] ?.[23,25] name[25,26] )[26,27] .[27,28] name[28,29] ;[29,30] function[31,39] name[40,41] ([41,42] )[42,43] {[44,45] new[46,49] .[49,50] name[50,56] }[57,58] import[59,65] ([65,66] string[66,69|67,68]="x" )[69,70] ;[70,71] import[72,78] ([78,79] string[79,82|80,81]="y" ,[82,83] {[84,85] with[85,89] :[89,90] {[91,92] }[92,93] }[93,94] )[94,95] ;[95,96] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: ChainExpression[0,4]
      expression: MemberExpression[0,4] optional
        object: Identifier[0,1] name="a"
        property: Identifier[3,4] name="b"
  body[1]: ExpressionStatement[6,13]
    expression: ChainExpression[6,12]
      expression: MemberExpression[6,12] computed optional
        object: Identifier[6,7] name="a"
        property: Identifier[10,11] name="b"
  body[2]: ExpressionStatement[14,20]
    expression: ChainExpression[14,19]
      expression: CallExpression[14,19] optional
        callee: Identifier[14,15] name="a"
  body[3]: ExpressionStatement[21,30]
    expression: MemberExpression[21,29]
      object: ChainExpression[22,26]
        expression: MemberExpression[22,26] optional
          object: Identifier[22,23] name="a"
          property: Identifier[25,26] name="b"
      property: Identifier[28,29] name="c"
  body[4]: FunctionDeclaration[31,58]
    id: Identifier[40,41] name="t"
    body: BlockStatement[44,58]
      body: ExpressionStatement[46,56]
        expression: MetaProperty[46,56]
          meta: Identifier[46,49] name="new"
          property: Identifier[50,56] name="target"
  body[5]: ExpressionStatement[59,71]
    expression: ImportExpression[59,70]
      source: Literal[66,69] value="x" raw="'x'"
  body[6]: ExpressionStatement[72,96]
    expression: ImportExpression[72,95]
      source: Literal[79,82] value="y" raw="'y'"
      options: ObjectExpression[84,94]
        properties: Property[85,93] kind="init"
          key: Identifier[85,89] name="with"
          value: ObjectExpression[91,93]
```

## prints {"mode":"beautify"}: code

```
a?.b;
a?.[b];
a?.();
(a?.b).c;
function t() {
  new.target;
}
import("x");
import("y", { with: {} });
```

## prints {"mode":"minify"}: code

```
a?.b;a?.[b];a?.();(a?.b).c;function t(){new.target}import("x");import("y",{with:{}});
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
a?.b,a?.[b],a?.(),(a?.b).c;function t(){}import("x"),import("y",{with:{}});
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
a?.b,a?.[b],a?.(),(a?.b).c;function t(){}import("x"),import("y",{with:{}});
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
a?.b,a?.[b],a?.(),(a?.b).c;function t(){}import('x'),import('y',{with:{}});
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
a?.b,a?.[b],a?.(),(a?.b).c
function t(){}import("x"),import("y",{"with":{}})

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
a?.b,a?.[b],a?.(),(a?.b).c;function t(){}import("x"),import("y",{with:{}});
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
a?.b,a?.[b],a?.(),(a?.b).c;function t(){}import("x"),import("y",{with:{}});
```

## prints {"mode":"copy"}: code

```
a?.b; a?.[b]; a?.(); (a?.b).c; function t() { new.target } import('x'); import('y', {with: {}});
```
