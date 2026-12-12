## tokenizes: tokens

```
name[0,1] =[1,2] string[2,5|3,4]="a" .[5,6] name[6,12] ([12,13] [[13,14] num[14,15] ,[15,16] num[16,17] ][17,18] ,[18,19] name[19,20] )[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: AssignmentExpression[0,21] operator="="
      left: Identifier[0,1] name="x"
      right: CallExpression[2,21]
        callee: MemberExpression[2,12]
          object: Literal[2,5] value="a" raw="\"a\""
          property: Identifier[6,12] name="concat"
        arguments[0]: ArrayExpression[13,18]
          elements[0]: Literal[14,15] value=1 raw="1"
          elements[1]: Literal[16,17] value=2 raw="2"
        arguments[1]: Identifier[19,20] name="b"
```

## prints {"mode":"beautify"}: code

```
x = "a".concat([1, 2], b);
```

## prints {"mode":"minify"}: code

```
x="a".concat([1,2],b);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"ecma":2015}: code

```
x=`a1,2${b}`;
```

## prints {"mode":"copy"}: code

```
x="a".concat([1,2],b)

```
