## tokenizes: tokens

```
name[0,1] =[2,3] string[4,10|5,9]="😀😀" .[10,11] name[11,21] ([21,22] string[22,24|23,23]="" ,[24,25] string[26,29|27,28]="-" )[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: AssignmentExpression[0,30] operator="="
      left: Identifier[0,1] name="x"
      right: CallExpression[4,30]
        callee: MemberExpression[4,21]
          object: Literal[4,10] value="😀😀" raw="'😀😀'"
          property: Identifier[11,21] name="replaceAll"
        arguments[0]: Literal[22,24] raw="''"
        arguments[1]: Literal[26,29] value="-" raw="'-'"
```

## prints {"mode":"beautify"}: code

```
x = "😀😀".replaceAll("", "-");
```

## prints {"mode":"minify"}: code

```
x="😀😀".replaceAll("","-");
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
x=`-\ud83d-\ude00-\ud83d-\ude00-`;
```

## prints {"mode":"copy"}: code

```
x = '😀😀'.replaceAll('', '-')

```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":true}: code

```
x=`-\ud83d-\ude00-\ud83d-\ude00-`;
```
