## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] import[12,18] :[18,19] num[20,21] ,[21,22] export[23,29] :[29,30] num[31,32] }[33,34] ;[34,35] name[36,37] .[37,38] import[38,44] ;[44,45] name[46,47] .[47,48] export[48,54] ;[54,55] import[56,62] string[63,68|64,67]="./a" ;[68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: VariableDeclaration[0,35] kind="const"
    declarations: VariableDeclarator[6,34]
      id: Identifier[6,7] name="o"
      init: ObjectExpression[10,34]
        properties[0]: Property[12,21] kind="init"
          key: Identifier[12,18] name="import"
          value: Literal[20,21] value=1 raw="1"
        properties[1]: Property[23,32] kind="init"
          key: Identifier[23,29] name="export"
          value: Literal[31,32] value=2 raw="2"
  body[1]: ExpressionStatement[36,45]
    expression: MemberExpression[36,44]
      object: Identifier[36,37] name="o"
      property: Identifier[38,44] name="import"
  body[2]: ExpressionStatement[46,55]
    expression: MemberExpression[46,54]
      object: Identifier[46,47] name="o"
      property: Identifier[48,54] name="export"
  body[3]: ImportDeclaration[56,69]
    source: Literal[63,68] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const o = { import: 1, export: 2 };
o.import;
o.export;
import "./a";
```

## prints {"mode":"minify"}: code

```
const o={import:1,export:2};o.import;o.export;import"./a";
```

## prints {"mode":"copy"}: code

```
const o = { import: 1, export: 2 }; o.import; o.export; import "./a";
```
