## tokenizes: tokens

```
void[0,4] regexp[5,8|6,7]=/"/ ;[8,9] import[10,16] string[17,22|18,21]="./a" ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: UnaryExpression[0,8] prefix operator="void"
      argument: Literal[5,8] raw="/\"/"
  body[1]: ImportDeclaration[10,23]
    source: Literal[17,22] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
void /"/;
import "./a";
```

## prints {"mode":"minify"}: code

```
void/"/;import"./a";
```

## prints {"mode":"copy"}: code

```
void /"/; import "./a";
```
