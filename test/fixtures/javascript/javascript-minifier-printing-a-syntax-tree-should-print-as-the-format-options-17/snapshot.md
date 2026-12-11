## tokenizes: tokens

```
name[0,1] =[2,3] string[4,12|5,11]="\ud800" +/-[13,14] string[15,24|16,23]="\udc00x" +/-[25,26] string[27,38|28,37]="😀" end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ExpressionStatement[0,38]
    expression: AssignmentExpression[0,38] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,38] operator="+"
        left: BinaryExpression[4,24] operator="+"
          left: Literal[4,12] value="\ud800" raw="'\\uD800'"
          right: Literal[15,24] value="\udc00x" raw="'\\uDC00x'"
        right: Literal[27,38] value="😀" raw="'\\u{1F600}'"
```

## prints {"mode":"beautify"}: code

```
x = "\ud800" + "\udc00x" + "😀";
```

## prints {"mode":"minify"}: code

```
x="\ud800"+"\udc00x"+"😀";
```

## prints {"mode":"copy"}: code

```
x = '\uD800' + '\uDC00x' + '\u{1F600}'
```
