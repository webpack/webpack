## tokenizes: tokens

```
import[0,6] name[7,8] ,[8,9] {[10,11] name[12,13] name[14,16] name[17,18] }[19,20] name[21,25] string[26,29|27,28]="x" ;[29,30] import[31,37] *[38,39] name[40,42] name[43,45] name[46,50] string[51,54|52,53]="y" ;[54,55] export[56,62] *[63,64] name[65,69] string[70,73|71,72]="z" ;[73,74] name[75,77] ([77,78] name[78,79] ,[79,80] name[81,82] ,[82,83] name[84,86] .[86,87] name[87,88] )[88,89] ;[89,90] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: ImportDeclaration[0,30]
    specifiers[0]: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="d"
    specifiers[1]: ImportSpecifier[12,18]
      imported: Identifier[12,13] name="n"
      local: Identifier[17,18] name="m"
    source: Literal[26,29] value="x" raw="\"x\""
  body[1]: ImportDeclaration[31,55]
    specifiers: ImportNamespaceSpecifier[38,45]
      local: Identifier[43,45] name="ns"
    source: Literal[51,54] value="y" raw="\"y\""
  body[2]: ExportAllDeclaration[56,74]
    source: Literal[70,73] value="z" raw="\"z\""
  body[3]: ExpressionStatement[75,90]
    expression: CallExpression[75,89]
      callee: Identifier[75,77] name="fn"
      arguments[0]: Identifier[78,79] name="d"
      arguments[1]: Identifier[81,82] name="m"
      arguments[2]: MemberExpression[84,88]
        object: Identifier[84,86] name="ns"
        property: Identifier[87,88] name="k"
```

## prints {"mode":"beautify"}: code

```
import d, { n as m } from "x";
import * as ns from "y";
export * from "z";
fn(d, m, ns.k);
```

## prints {"mode":"minify"}: code

```
import d,{n as m}from"x";import*as ns from"y";export*from"z";fn(d,m,ns.k);
```

## prints {"mode":"copy"}: code

```
import d, { n as m } from "x"; import * as ns from "y"; export * from "z"; fn(d, m, ns.k);
```
