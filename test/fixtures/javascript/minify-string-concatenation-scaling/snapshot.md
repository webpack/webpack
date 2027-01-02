## tokenizes: tokens

```
name[0,1] =[1,2] name[2,4] +/-[4,5] string[5,9|6,8]="s0" +/-[9,10] name[10,12] +/-[12,13] string[13,17|14,16]="s1" +/-[17,18] name[18,20] +/-[20,21] string[21,25|22,24]="s2" +/-[25,26] name[26,28] +/-[28,29] string[29,33|30,32]="s3" +/-[33,34] name[34,35] ;[35,36] end=36
```

## parses: tree

```
length 1095, sha256 8ab29682515a756a
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: AssignmentExpression[0,35] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[2,35] ope
…
          right: Literal[21,25] value="s2" raw="\"s2\""
            right: Identifier[26,28] name="a3"
          right: Literal[29,33] value="s3" raw="\"s3\""
        right: Identifier[34,35] name="b"
```

## prints {"mode":"beautify"}: code

```
x = a0 + "s0" + a1 + "s1" + a2 + "s2" + a3 + "s3" + b;
```

## prints {"mode":"minify"}: code

```
x=a0+"s0"+a1+"s1"+a2+"s2"+a3+"s3"+b;
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
x=a0+"s0"+a1+"s1"+a2+"s2"+a3+"s3"+b;
```

## prints {"mode":"copy"}: code

```
x=a0+"s0"+a1+"s1"+a2+"s2"+a3+"s3"+b;
```
