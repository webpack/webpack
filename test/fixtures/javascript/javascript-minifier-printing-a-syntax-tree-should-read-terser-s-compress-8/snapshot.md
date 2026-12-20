## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] name[5,12] .[12,13] name[13,16] ([16,17] name[17,18] ([18,19] )[19,20] )[20,21] ;[21,22] for[22,25] ([25,26] ;[26,27] ;[27,28] )[28,29] name[29,36] .[36,37] name[37,40] ([40,41] num[41,42] )[42,43] ;[43,44] name[44,45] =[45,46] name[46,53] .[53,54] name[54,57] ([57,58] num[58,59] )[59,60] ;[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: IfStatement[0,22]
    test: Identifier[3,4] name="a"
    consequent: ExpressionStatement[5,22]
      expression: CallExpression[5,21]
        callee: MemberExpression[5,16]
          object: Identifier[5,12] name="console"
          property: Identifier[13,16] name="log"
        arguments: CallExpression[17,20]
          callee: Identifier[17,18] name="f"
  body[1]: ForStatement[22,44]
    body: ExpressionStatement[29,44]
      expression: CallExpression[29,43]
        callee: MemberExpression[29,40]
          object: Identifier[29,36] name="console"
          property: Identifier[37,40] name="log"
        arguments: Literal[41,42] value=1 raw="1"
  body[2]: ExpressionStatement[44,61]
    expression: AssignmentExpression[44,60] operator="="
      left: Identifier[44,45] name="x"
      right: CallExpression[46,60]
        callee: MemberExpression[46,57]
          object: Identifier[46,53] name="console"
          property: Identifier[54,57] name="log"
        arguments: Literal[58,59] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
if (a) console.log(f());
for (;;) console.log(1);
x = console.log(2);
```

## prints {"mode":"minify"}: code

```
if(a)console.log(f());for(;;)console.log(1);x=console.log(2);
```

## prints {"mode":"minify","compress":{"drop_console":true},"mangle":false}: code

```
if(a);for(;;);x=void 0;
```

## prints {"mode":"copy"}: code

```
if(a)console.log(f());for(;;)console.log(1);x=console.log(2);
```
