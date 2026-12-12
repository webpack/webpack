## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,18] ([18,19] name[19,20] )[20,21] ,[21,22] name[23,29] ([29,30] name[30,31] +/-[32,33] name[34,35] )[35,36] ,[36,37] name[38,44] ([44,45] name[45,46] +/-[47,48] name[49,50] )[50,51] ,[51,52] name[53,59] ([59,60] name[60,61] *[62,63] name[64,65] )[65,66] ,[66,67] name[68,74] ([74,75] name[75,76] ||[77,79] name[80,81] )[81,82] ,[82,83] name[84,90] ([90,91] name[91,92] ?[93,94] name[95,96] :[97,98] name[99,100] )[100,101] ,[101,102] name[103,109] ([109,110] name[110,111] ,[111,112] name[113,114] )[114,115] ,[115,116] name[117,123] ([123,124] ...[124,127] name[127,128] )[128,129] ,[129,130] name[131,137] ([137,138] )[138,139] )[139,140] ;[140,141] name[142,143] =[144,145] name[146,152] ([152,153] name[153,154] )[154,155] .[155,156] name[156,162] +/-[163,164] name[165,171] ([171,172] name[172,173] )[173,174] +/-[175,176] typeof[177,183] name[184,190] ([190,191] name[191,192] )[192,193] ;[193,194] name[195,196] =[197,198] `[199,200] template[200,200] ${[200,202] name[202,208] ([208,209] name[209,210] )[210,211] }[211,212] template[212,212] `[212,213] +/-[214,215] ([216,217] num[217,218] +/-[219,220] name[221,227] ([227,228] name[228,229] )[229,230] )[230,231] +/-[232,233] ([234,235] name[235,241] ([241,242] !/~[242,243] ([243,244] name[244,245] ==/!=/===/!==[246,248] name[249,250] )[250,251] )[251,252] ==/!=/===/!==[253,255] name[256,257] )[257,258] +/-[259,260] name[261,267] ([267,268] name[268,269] )[269,270] **[271,273] num[274,275] ;[275,276] name[277,278] =[279,280] name[281,282] ?[283,284] name[285,291] ([291,292] name[292,293] )[293,294] :[295,296] name[297,303] ([303,304] name[304,305] )[305,306] ;[306,307] end=308
```

## parses: tree

```
Program[0,308] sourceType="module"
  body[0]: ExpressionStatement[0,141]
    expression: CallExpression[0,140]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: CallExpression[12,21]
        callee: Identifier[12,18] name="String"
        arguments: Identifier[19,20] name="a"
      arguments[1]: CallExpression[23,36]
        callee: Identifier[23,29] name="String"
        arguments: BinaryExpression[30,35] operator="+"
          left: Identifier[30,31] name="a"
          right: Identifier[34,35] name="b"
      arguments[2]: CallExpression[38,51]
        callee: Identifier[38,44] name="String"
        arguments: BinaryExpression[45,50] operator="-"
          left: Identifier[45,46] name="a"
          right: Identifier[49,50] name="b"
      arguments[3]: CallExpression[53,66]
        callee: Identifier[53,59] name="String"
        arguments: BinaryExpression[60,65] operator="*"
          left: Identifier[60,61] name="a"
          right: Identifier[64,65] name="b"
      arguments[4]: CallExpression[68,82]
        callee: Identifier[68,74] name="String"
        arguments: LogicalExpression[75,81] operator="||"
          left: Identifier[75,76] name="a"
          right: Identifier[80,81] name="b"
      arguments[5]: CallExpression[84,101]
        callee: Identifier[84,90] name="String"
        arguments: ConditionalExpression[91,100]
          test: Identifier[91,92] name="a"
          consequent: Identifier[95,96] name="b"
          alternate: Identifier[99,100] name="c"
      arguments[6]: CallExpression[103,115]
        callee: Identifier[103,109] name="String"
        arguments[0]: Identifier[110,111] name="a"
        arguments[1]: Identifier[113,114] name="b"
      arguments[7]: CallExpression[117,129]
        callee: Identifier[117,123] name="String"
        arguments: SpreadElement[124,128]
          argument: Identifier[127,128] name="a"
      arguments[8]: CallExpression[131,139]
        callee: Identifier[131,137] name="String"
  body[1]: ExpressionStatement[142,194]
    expression: AssignmentExpression[142,193] operator="="
      left: Identifier[142,143] name="x"
      right: BinaryExpression[146,193] operator="+"
        left: BinaryExpression[146,174] operator="+"
          left: MemberExpression[146,162]
            object: CallExpression[146,155]
              callee: Identifier[146,152] name="String"
              arguments: Identifier[153,154] name="a"
            property: Identifier[156,162] name="length"
          right: CallExpression[165,174]
            callee: Identifier[165,171] name="String"
            arguments: Identifier[172,173] name="a"
        right: UnaryExpression[177,193] prefix operator="typeof"
          argument: CallExpression[184,193]
            callee: Identifier[184,190] name="String"
            arguments: Identifier[191,192] name="a"
  body[2]: ExpressionStatement[195,276]
    expression: AssignmentExpression[195,275] operator="="
      left: Identifier[195,196] name="y"
      right: BinaryExpression[199,275] operator="+"
        left: BinaryExpression[199,258] operator="+"
          left: BinaryExpression[199,231] operator="+"
            left: TemplateLiteral[199,213]
              quasis[0]: TemplateElement[200,200] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[212,212] value={"raw":"","cooked":""} tail
              expressions: CallExpression[202,211]
                callee: Identifier[202,208] name="String"
                arguments: Identifier[209,210] name="a"
            right: BinaryExpression[217,230] operator="-"
              left: Literal[217,218] value=1 raw="1"
              right: CallExpression[221,230]
                callee: Identifier[221,227] name="String"
                arguments: Identifier[228,229] name="a"
          right: BinaryExpression[235,257] operator="=="
            left: CallExpression[235,252]
              callee: Identifier[235,241] name="String"
              arguments: UnaryExpression[242,251] prefix operator="!"
                argument: BinaryExpression[244,250] operator="=="
                  left: Identifier[244,245] name="a"
                  right: Identifier[249,250] name="b"
            right: Identifier[256,257] name="b"
        right: BinaryExpression[261,275] operator="**"
          left: CallExpression[261,270]
            callee: Identifier[261,267] name="String"
            arguments: Identifier[268,269] name="a"
          right: Literal[274,275] value=2 raw="2"
  body[3]: ExpressionStatement[277,307]
    expression: AssignmentExpression[277,306] operator="="
      left: Identifier[277,278] name="z"
      right: ConditionalExpression[281,306]
        test: Identifier[281,282] name="c"
        consequent: CallExpression[285,294]
          callee: Identifier[285,291] name="String"
          arguments: Identifier[292,293] name="a"
        alternate: CallExpression[297,306]
          callee: Identifier[297,303] name="String"
          arguments: Identifier[304,305] name="b"
```

## prints {"mode":"beautify"}: code

```
console.log(
  String(a),
  String(a + b),
  String(a - b),
  String(a * b),
  String(a || b),
  String(a ? b : c),
  String(a, b),
  String(...a),
  String()
);
x = String(a).length + String(a) + typeof String(a);
y =
  `${String(a)}` + (1 - String(a)) + (String(!(a == b)) == b) + String(a) ** 2;
z = c ? String(a) : String(b);
```

## prints {"mode":"minify"}: code

```
console.log(String(a),String(a+b),String(a-b),String(a*b),String(a||b),String(a?b:c),String(a,b),String(...a),String());x=String(a).length+String(a)+typeof String(a);y=`${String(a)}`+(1-String(a))+(String(!(a==b))==b)+String(a)**2;z=c?String(a):String(b);
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":2026,"unsafe":true},"mangle":{"toplevel":false}}: code

```
console.log(a+"",(a+b)+"",(a-b)+"",(a*b)+"",(a||b)+"",(a?b:c)+"",String(a,b),String(...a),""),x=(a+"").length+(a+"")+typeof(a+""),y=`${a}`+(1-(a+""))+((a!=b)+""==b)+(a+"")**2,z=c?a+"":b+"";
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":2026},"mangle":{"toplevel":false}}: code

```
console.log(String(a),String(a+b),String(a-b),String(a*b),String(a||b),String(a?b:c),String(a,b),String(...a),""),x=String(a).length+String(a)+typeof String(a),y=`${String(a)}`+(1-String(a))+(String(a!=b)==b)+String(a)**2,z=c?String(a):String(b);
```

## prints {"mode":"copy"}: code

```
console.log(String(a), String(a + b), String(a - b), String(a * b), String(a || b), String(a ? b : c), String(a, b), String(...a), String());
x = String(a).length + String(a) + typeof String(a);
y = `${String(a)}` + (1 - String(a)) + (String(!(a == b)) == b) + String(a) ** 2;
z = c ? String(a) : String(b);

```
