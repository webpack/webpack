## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] export[12,18] ([18,19] )[19,20] {[21,22] }[22,23] }[24,25] ;[25,26] import[27,33] string[34,39|35,38]="./a" ;[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: VariableDeclaration[0,26] kind="const"
    declarations: VariableDeclarator[6,25]
      id: Identifier[6,7] name="o"
      init: ObjectExpression[10,25]
        properties: Property[12,23] method kind="init"
          key: Identifier[12,18] name="export"
          value: FunctionExpression[18,23]
            body: BlockStatement[21,23]
  body[1]: ImportDeclaration[27,40]
    source: Literal[34,39] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const o = { export() {} };
import "./a";
```

## prints {"mode":"minify"}: code

```
const o={export(){}};import"./a";
```

## prints {"mode":"copy"}: code

```
const o = { export() {} }; import "./a";
```
