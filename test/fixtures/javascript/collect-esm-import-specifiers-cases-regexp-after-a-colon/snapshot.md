## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] name[12,13] :[13,14] regexp[15,18|16,17]=/"/ }[19,20] ;[20,21] import[22,28] string[29,34|30,33]="./a" ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,7] name="o"
      init: ObjectExpression[10,20]
        properties: Property[12,18] kind="init"
          key: Identifier[12,13] name="a"
          value: Literal[15,18] raw="/\"/"
  body[1]: ImportDeclaration[22,35]
    source: Literal[29,34] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const o = { a: /"/ };
import "./a";
```

## prints {"mode":"minify"}: code

```
const o={a:/"/};import"./a";
```

## prints {"mode":"copy"}: code

```
const o = { a: /"/ }; import "./a";
```
