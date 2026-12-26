## tokenizes: tokens

```
name[0,1] [[1,2] string[2,7|3,6]="foo" ][7,8] =[9,10] string[11,16|12,15]="bar" ;[16,17] name[18,19] .[19,20] if[20,22] =[23,24] string[25,29|26,28]="if" ;[29,30] name[31,32] [[32,33] string[33,36|34,35]="*" ][36,37] =[38,39] string[40,50|41,49]="asterisk" ;[50,51] name[52,53] [[53,54] string[54,57|55,56]="ຳ" ][57,58] =[59,60] string[61,70|62,69]="unicode" ;[70,71] name[72,73] [[73,74] string[74,76|75,75]="" ][76,77] =[78,79] string[80,92|81,91]="whitespace" ;[92,93] name[94,95] .[95,96] name[96,98] =[99,100] string[101,111|102,110]="authored" ;[111,112] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,16] operator="="
      left: MemberExpression[0,8] computed
        object: Identifier[0,1] name="a"
        property: Literal[2,7] value="foo" raw="\"foo\""
      right: Literal[11,16] value="bar" raw="\"bar\""
  body[1]: ExpressionStatement[18,30]
    expression: AssignmentExpression[18,29] operator="="
      left: MemberExpression[18,22]
        object: Identifier[18,19] name="a"
        property: Identifier[20,22] name="if"
      right: Literal[25,29] value="if" raw="\"if\""
  body[2]: ExpressionStatement[31,51]
    expression: AssignmentExpression[31,50] operator="="
      left: MemberExpression[31,37] computed
        object: Identifier[31,32] name="a"
        property: Literal[33,36] value="*" raw="\"*\""
      right: Literal[40,50] value="asterisk" raw="\"asterisk\""
  body[3]: ExpressionStatement[52,71]
    expression: AssignmentExpression[52,70] operator="="
      left: MemberExpression[52,58] computed
        object: Identifier[52,53] name="a"
        property: Literal[54,57] value="ຳ" raw="\"ຳ\""
      right: Literal[61,70] value="unicode" raw="\"unicode\""
  body[4]: ExpressionStatement[72,93]
    expression: AssignmentExpression[72,92] operator="="
      left: MemberExpression[72,77] computed
        object: Identifier[72,73] name="a"
        property: Literal[74,76] raw="\"\""
      right: Literal[80,92] value="whitespace" raw="\"whitespace\""
  body[5]: ExpressionStatement[94,112]
    expression: AssignmentExpression[94,111] operator="="
      left: MemberExpression[94,98]
        object: Identifier[94,95] name="a"
        property: Identifier[96,98] name="你好"
      right: Literal[101,111] value="authored" raw="\"authored\""
```

## prints {"mode":"beautify"}: code

```
a["foo"] = "bar";
a.if = "if";
a["*"] = "asterisk";
a["ຳ"] = "unicode";
a[""] = "whitespace";
a.你好 = "authored";
```

## prints {"mode":"minify"}: code

```
a["foo"]="bar";a.if="if";a["*"]="asterisk";a["ຳ"]="unicode";a[""]="whitespace";a.你好="authored";
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"properties":true},"mangle":false,"format":{"ie8":false}}: code

```
a.foo="bar";a.if="if";a["*"]="asterisk";a["ຳ"]="unicode";a[""]="whitespace";a.你好="authored";
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
a.foo=`bar`,a.if=`if`,a[`*`]=`asterisk`,a.ຳ=`unicode`,a[``]=`whitespace`,a.你好=`authored`;
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"format":{"safari10":true}}: code

```
a.foo=`bar`,a.if=`if`,a[`*`]=`asterisk`,a[`ຳ`]=`unicode`,a[``]=`whitespace`,a.你好=`authored`;
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
a["foo"]="bar";a.if="if";a["*"]="asterisk";a["ຳ"]="unicode";a[""]="whitespace";a.你好="authored";
```

## prints {"mode":"copy"}: code

```
a["foo"] = "bar";
a.if = "if";
a["*"] = "asterisk";
a["ຳ"] = "unicode";
a[""] = "whitespace";
a.你好 = "authored";

```
