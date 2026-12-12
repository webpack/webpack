## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,9] ([9,10] string[10,15|11,14]="0b1" )[15,16] ,[16,17] name[17,21] .[21,22] name[22,25] ([25,26] string[26,32|27,31]=" 0O7" )[32,33] ][33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: AssignmentExpression[0,34] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,34]
        elements[0]: CallExpression[3,16]
          callee: Identifier[3,9] name="Number"
          arguments: Literal[10,15] value="0b1" raw="\"0b1\""
        elements[1]: CallExpression[17,33]
          callee: MemberExpression[17,25]
            object: Identifier[17,21] name="Math"
            property: Identifier[22,25] name="abs"
          arguments: Literal[26,32] value=" 0O7" raw="\" 0O7\""
```

## prints {"mode":"beautify"}: code

```
x = [Number("0b1"), Math.abs(" 0O7")];
```

## prints {"mode":"minify"}: code

```
x=[Number("0b1"),Math.abs(" 0O7")];
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":2015},"mangle":{"toplevel":false}}: code

```
x=[1,7];
```

## prints {"mode":"copy"}: code

```
x=[Number("0b1"),Math.abs(" 0O7")]
```
