## tokenizes: tokens

```
while[0,5] ([6,7] name[7,8] ([8,9] name[9,10] )[10,11] )[11,12] regexp[13,16|14,15]=/"/ .[16,17] name[17,21] ([21,22] name[22,23] )[23,24] ;[24,25] import[26,32] string[33,38|34,37]="./a" ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: WhileStatement[0,25]
    test: CallExpression[7,11]
      callee: Identifier[7,8] name="f"
      arguments: Identifier[9,10] name="a"
    body: ExpressionStatement[13,25]
      expression: CallExpression[13,24]
        callee: MemberExpression[13,21]
          object: Literal[13,16] raw="/\"/"
          property: Identifier[17,21] name="test"
        arguments: Identifier[22,23] name="a"
  body[1]: ImportDeclaration[26,39]
    source: Literal[33,38] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
while (f(a)) /"/.test(a);
import "./a";
```

## prints {"mode":"minify"}: code

```
while(f(a))/"/.test(a);import"./a";
```

## prints {"mode":"copy"}: code

```
while (f(a)) /"/.test(a); import "./a";
```
