## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,11] ([11,12] )[12,13] /[14,15] num[16,17] /[18,19] string[20,23|21,22]="1" ;[23,24] import[25,31] string[32,37|33,36]="./a" ;[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: Identifier[6,7] name="x"
      init: BinaryExpression[10,23] operator="/"
        left: BinaryExpression[10,17] operator="/"
          left: CallExpression[10,13]
            callee: Identifier[10,11] name="f"
          right: Literal[16,17] value=2 raw="2"
        right: Literal[20,23] value="1" raw="\"1\""
  body[1]: ImportDeclaration[25,38]
    source: Literal[32,37] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const x = f() / 2 / "1";
import "./a";
```

## prints {"mode":"minify"}: code

```
const x=f()/2/"1";import"./a";
```

## prints {"mode":"copy"}: code

```
const x = f() / 2 / "1"; import "./a";
```
