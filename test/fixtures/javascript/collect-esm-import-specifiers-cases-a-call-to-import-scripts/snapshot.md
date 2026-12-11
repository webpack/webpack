## tokenizes: tokens

```
name[0,13] ([13,14] string[14,22|15,21]="./nope" )[22,23] ;[23,24] import[25,31] string[32,37|33,36]="./a" ;[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: CallExpression[0,23]
      callee: Identifier[0,13] name="importScripts"
      arguments: Literal[14,22] value="./nope" raw="\"./nope\""
  body[1]: ImportDeclaration[25,38]
    source: Literal[32,37] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
importScripts("./nope");
import "./a";
```

## prints {"mode":"minify"}: code

```
importScripts("./nope");import"./a";
```

## prints {"mode":"copy"}: code

```
importScripts("./nope"); import "./a";
```
