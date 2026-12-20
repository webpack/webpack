## tokenizes: tokens

```
string[0,7|1,6]="<!--" ;[7,8] name[8,15] .[15,16] name[16,19] ([19,20] num[20,21] )[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body[0]: ExpressionStatement[0,8] directive="\\<!--"
    expression: Literal[0,7] value="<!--" raw="'\\<!--'"
  body[1]: ExpressionStatement[8,22]
    expression: CallExpression[8,22]
      callee: MemberExpression[8,19]
        object: Identifier[8,15] name="console"
        property: Identifier[16,19] name="log"
      arguments: Literal[20,21] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
'\x3c!--';
console.log(1);
```

## prints {"mode":"minify"}: code

```
'\x3c!--';console.log(1);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
'\x3c!--';console.log(1);
```

## prints {"mode":"copy"}: code

```
'\<!--';console.log(1)
```
