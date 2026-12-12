## tokenizes: tokens

```
name[0,1] =[2,3] string[4,11|5,10]="abcde" .[11,12] name[12,22] ([22,23] string[23,28|24,27]="bcd" ,[28,29] string[29,32|30,31]="c" )[32,33] ;[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: AssignmentExpression[0,33] operator="="
      left: Identifier[0,1] name="x"
      right: CallExpression[4,33]
        callee: MemberExpression[4,22]
          object: Literal[4,11] value="abcde" raw="\"abcde\""
          property: Identifier[12,22] name="replaceAll"
        arguments[0]: Literal[23,28] value="bcd" raw="\"bcd\""
        arguments[1]: Literal[29,32] value="c" raw="\"c\""
```

## prints {"mode":"beautify"}: code

```
x = "abcde".replaceAll("bcd", "c");
```

## prints {"mode":"minify"}: code

```
x="abcde".replaceAll("bcd","c");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
x="abcde".replaceAll("bcd","c");
```

## prints {"mode":"copy"}: code

```
x = "abcde".replaceAll("bcd","c");

```
