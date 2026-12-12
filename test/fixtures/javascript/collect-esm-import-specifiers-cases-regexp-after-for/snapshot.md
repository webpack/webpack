## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] ;[6,7] )[7,8] regexp[9,12|10,11]=/"/ .[12,13] name[13,17] ([17,18] name[18,19] )[19,20] ;[20,21] import[22,28] string[29,34|30,33]="./a" ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: ForStatement[0,21]
    body: ExpressionStatement[9,21]
      expression: CallExpression[9,20]
        callee: MemberExpression[9,17]
          object: Literal[9,12] raw="/\"/"
          property: Identifier[13,17] name="test"
        arguments: Identifier[18,19] name="a"
  body[1]: ImportDeclaration[22,35]
    source: Literal[29,34] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
for (;;) /"/.test(a);
import "./a";
```

## prints {"mode":"minify"}: code

```
for(;;)/"/.test(a);import"./a";
```

## prints {"mode":"copy"}: code

```
for (;;) /"/.test(a); import "./a";
```
