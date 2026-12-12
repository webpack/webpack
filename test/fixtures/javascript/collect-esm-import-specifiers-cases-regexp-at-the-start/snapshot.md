## tokenizes: tokens

```
regexp[0,3|1,2]=/"/ .[3,4] name[4,8] ([8,9] name[9,10] )[10,11] ;[11,12] import[13,19] string[20,25|21,24]="./a" ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: CallExpression[0,11]
      callee: MemberExpression[0,8]
        object: Literal[0,3] raw="/\"/"
        property: Identifier[4,8] name="test"
      arguments: Identifier[9,10] name="a"
  body[1]: ImportDeclaration[13,26]
    source: Literal[20,25] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
/"/.test(a);
import "./a";
```

## prints {"mode":"minify"}: code

```
/"/.test(a);import"./a";
```

## prints {"mode":"copy"}: code

```
/"/.test(a); import "./a";
```
