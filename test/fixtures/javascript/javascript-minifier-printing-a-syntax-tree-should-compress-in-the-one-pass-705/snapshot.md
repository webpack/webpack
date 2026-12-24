## tokenizes: tokens

```
!/~[0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] string[18,23|19,22]="\\." ;[23,24] var[24,27] name[28,29] =[29,30] string[30,34|31,33]="[^" +/-[34,35] name[35,36] +/-[36,37] string[37,40|38,39]="]" ;[40,41] var[41,44] name[45,46] =[46,47] regexp[47,52|48,51]=/(W)/ .[52,53] name[53,59] .[59,60] name[60,67] ([67,68] string[68,71|69,70]="W" ,[71,72] name[72,73] )[73,74] ;[74,75] var[75,78] name[79,80] =[80,81] new[81,84] name[85,91] ([91,92] string[92,94|93,93]="" +/-[94,95] string[95,98|96,97]="^" +/-[98,99] name[99,100] +/-[100,101] name[101,102] +/-[102,103] string[103,106|104,105]="$" )[106,107] ;[107,108] name[108,109] ([109,110] name[110,111] ,[111,112] name[112,113] ,[113,114] name[114,115] )[115,116] }[116,117] ([117,118] )[118,119] end=119
```

## parses: tree

```
Program[0,119] sourceType="module"
  body: ExpressionStatement[0,119]
    expression: UnaryExpression[0,119] prefix operator="!"
      argument: CallExpression[1,119]
        callee: FunctionExpression[1,117]
          body: BlockStatement[11,117]
            body[0]: VariableDeclaration[12,24] kind="var"
              declarations: VariableDeclarator[16,23]
                id: Identifier[16,17] name="a"
                init: Literal[18,23] value="\\." raw="\"\\\\.\""
            body[1]: VariableDeclaration[24,41] kind="var"
              declarations: VariableDeclarator[28,40]
                id: Identifier[28,29] name="w"
                init: BinaryExpression[30,40] operator="+"
                  left: BinaryExpression[30,36] operator="+"
                    left: Literal[30,34] value="[^" raw="\"[^\""
                    right: Identifier[35,36] name="a"
                  right: Literal[37,40] value="]" raw="\"]\""
            body[2]: VariableDeclaration[41,75] kind="var"
              declarations: VariableDeclarator[45,74]
                id: Identifier[45,46] name="d"
                init: CallExpression[47,74]
                  callee: MemberExpression[47,67]
                    object: MemberExpression[47,59]
                      object: Literal[47,52] raw="/(W)/"
                      property: Identifier[53,59] name="source"
                    property: Identifier[60,67] name="replace"
                  arguments[0]: Literal[68,71] value="W" raw="\"W\""
                  arguments[1]: Identifier[72,73] name="w"
            body[3]: VariableDeclaration[75,108] kind="var"
              declarations: VariableDeclarator[79,107]
                id: Identifier[79,80] name="t"
                init: NewExpression[81,107]
                  callee: Identifier[85,91] name="RegExp"
                  arguments: BinaryExpression[92,106] operator="+"
                    left: BinaryExpression[92,102] operator="+"
                      left: BinaryExpression[92,100] operator="+"
                        left: BinaryExpression[92,98] operator="+"
                          left: Literal[92,94] raw="\"\""
                          right: Literal[95,98] value="^" raw="\"^\""
                        right: Identifier[99,100] name="d"
                      right: Identifier[101,102] name="n"
                    right: Literal[103,106] value="$" raw="\"$\""
            body[4]: ExpressionStatement[108,116]
              expression: CallExpression[108,116]
                callee: Identifier[108,109] name="g"
                arguments[0]: Identifier[110,111] name="t"
                arguments[1]: Identifier[112,113] name="w"
                arguments[2]: Identifier[114,115] name="a"
```

## prints {"mode":"beautify"}: code

```
!function () {
  var a = "\\.";
  var w = "[^" + a + "]";
  var d = /(W)/.source.replace("W", w);
  var t = new RegExp("" + "^" + d + n + "$");
  g(t, w, a);
}();
```

## prints {"mode":"minify"}: code

```
!function(){var a="\\.";var w="[^"+a+"]";var d=/(W)/.source.replace("W",w);var t=new RegExp(""+"^"+d+n+"$");g(t,w,a)}();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
!function(){var a="[^\\.]",r=RegExp("^"+"(W)".replace("W",a)+n+"$");g(r,a,"\\.")}();
```

## prints {"mode":"copy"}: code

```
!function(){var a="\\.";var w="[^"+a+"]";var d=/(W)/.source.replace("W",w);var t=new RegExp(""+"^"+d+n+"$");g(t,w,a)}()
```
