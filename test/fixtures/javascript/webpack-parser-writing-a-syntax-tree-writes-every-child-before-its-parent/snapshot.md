## tokenizes: tokens

```
name[0,3] name[4,5] ,[5,6] name[7,8] ;[8,9] function[10,18] name[19,20] ([20,21] )[21,22] {[23,24] new[25,28] .[28,29] name[29,35] ;[35,36] }[37,38] import[39,45] .[45,46] name[46,50] .[50,51] name[51,54] ;[54,55] export[56,62] {[63,64] name[65,66] name[67,69] name[70,71] ,[71,72] name[73,74] }[75,76] ;[76,77] export[78,84] *[85,86] name[87,89] name[90,91] name[92,96] string[97,100|98,99]="e" ;[100,101] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body[0]: VariableDeclaration[0,9] kind="let"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
    declarations[1]: VariableDeclarator[7,8]
      id: Identifier[7,8] name="c"
  body[1]: FunctionDeclaration[10,38]
    id: Identifier[19,20] name="n"
    body: BlockStatement[23,38]
      body: ExpressionStatement[25,36]
        expression: MetaProperty[25,35]
          meta: Identifier[25,28] name="new"
          property: Identifier[29,35] name="target"
  body[2]: ExpressionStatement[39,55]
    expression: MemberExpression[39,54]
      object: MetaProperty[39,50]
        meta: Identifier[39,45] name="import"
        property: Identifier[46,50] name="meta"
      property: Identifier[51,54] name="url"
  body[3]: ExportNamedDeclaration[56,77]
    specifiers[0]: ExportSpecifier[65,71]
      local: Identifier[65,66] name="a"
      exported: Identifier[70,71] name="b"
    specifiers[1]: ExportSpecifier[73,74]
      local: Identifier[73,74] name="c"
      exported: Identifier[73,74] name="c"
  body[4]: ExportAllDeclaration[78,101]
    exported: Identifier[90,91] name="d"
    source: Literal[97,100] value="e" raw="\"e\""
```

## prints {"mode":"beautify"}: code

```
let a, c;
function n() {
  new.target;
}
import.meta.url;
export { a as b, c };
export * as d from "e";
```

## prints {"mode":"minify"}: code

```
let a,c;function n(){new.target}import.meta.url;export{a as b,c};export*as d from"e";
```

## prints {"mode":"copy"}: code

```
let a, c; function n() { new.target; } import.meta.url; export { a as b, c }; export * as d from "e";
```
