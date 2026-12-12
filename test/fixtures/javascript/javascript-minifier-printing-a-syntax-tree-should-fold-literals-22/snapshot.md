## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] `[3,4] template[4,4] ${[4,6] num[6,7] ?[7,8] regexp[8,11|9,10]=/c/ :[11,12] regexp[12,15|13,14]=/d/ }[15,16] template[16,16] `[16,17] ,[17,18] typeof[18,24] ([24,25] name[25,26] ==/!=/===/!==[26,29] name[29,30] ([30,31] )[31,32] )[32,33] ,[33,34] string[34,42|35,41]="abcdef" .[42,43] name[43,49] ([49,50] [[50,51] ,[51,52] num[52,53] ][53,54] +/-[54,55] string[55,57|56,56]="" )[57,58] ,[58,59] string[59,63|60,62]="xb" .[63,64] name[64,71] ([71,72] string[72,77|73,76]="abc" [[77,78] num[78,79] ][79,80] )[80,81] ,[81,82] function[82,90] ([90,91] )[91,92] {[92,93] return[93,99] string[99,103|100,102]="ab" }[103,104] ([104,105] )[105,106] .[106,107] name[107,113] ,[113,114] [[114,115] ...[115,118] name[118,119] ,[119,120] string[120,123|121,122]="b" ][123,124] .[124,125] name[125,129] ([129,130] )[130,131] ,[131,132] ([132,133] name[133,134] ,[134,135] +/-[135,136] name[136,137] )[137,138] ??[138,140] num[140,141] ,[141,142] ([142,143] name[143,144] ,[144,145] name[145,146] )[146,147] ??[147,149] num[149,150] ,[150,151] ([151,152] name[152,153] ,[153,154] name[154,163] )[163,164] ??[164,166] num[166,167] ][167,168] end=169
```

## parses: tree

```
Program[0,169] sourceType="module"
  body: ExpressionStatement[0,168]
    expression: AssignmentExpression[0,168] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,168]
        elements[0]: TemplateLiteral[3,17]
          quasis[0]: TemplateElement[4,4] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[16,16] value={"raw":"","cooked":""} tail
          expressions: ConditionalExpression[6,15]
            test: Literal[6,7] value=0 raw="0"
            consequent: Literal[8,11] raw="/c/"
            alternate: Literal[12,15] raw="/d/"
        elements[1]: UnaryExpression[18,33] prefix operator="typeof"
          argument: BinaryExpression[25,32] operator="==="
            left: Identifier[25,26] name="a"
            right: CallExpression[29,32]
              callee: Identifier[29,30] name="f"
        elements[2]: CallExpression[34,58]
          callee: MemberExpression[34,49]
            object: Literal[34,42] value="abcdef" raw="\"abcdef\""
            property: Identifier[43,49] name="charAt"
          arguments: BinaryExpression[50,57] operator="+"
            left: ArrayExpression[50,54]
              elements[0]: null
              elements[1]: Literal[52,53] value=1 raw="1"
            right: Literal[55,57] raw="\"\""
        elements[3]: CallExpression[59,81]
          callee: MemberExpression[59,71]
            object: Literal[59,63] value="xb" raw="\"xb\""
            property: Identifier[64,71] name="indexOf"
          arguments: MemberExpression[72,80] computed
            object: Literal[72,77] value="abc" raw="\"abc\""
            property: Literal[78,79] value=1 raw="1"
        elements[4]: MemberExpression[82,113]
          object: CallExpression[82,106]
            callee: FunctionExpression[82,104]
              body: BlockStatement[92,104]
                body: ReturnStatement[93,103]
                  argument: Literal[99,103] value="ab" raw="\"ab\""
          property: Identifier[107,113] name="length"
        elements[5]: CallExpression[114,131]
          callee: MemberExpression[114,129]
            object: ArrayExpression[114,124]
              elements[0]: SpreadElement[115,119]
                argument: Identifier[118,119] name="a"
              elements[1]: Literal[120,123] value="b" raw="\"b\""
            property: Identifier[125,129] name="join"
        elements[6]: LogicalExpression[132,141] operator="??"
          left: SequenceExpression[133,137]
            expressions[0]: Identifier[133,134] name="y"
            expressions[1]: UnaryExpression[135,137] prefix operator="-"
              argument: Identifier[136,137] name="a"
          right: Literal[140,141] value=1 raw="1"
        elements[7]: LogicalExpression[142,150] operator="??"
          left: SequenceExpression[143,146]
            expressions[0]: Identifier[143,144] name="y"
            expressions[1]: Identifier[145,146] name="z"
          right: Literal[149,150] value=1 raw="1"
        elements[8]: LogicalExpression[151,167] operator="??"
          left: SequenceExpression[152,163]
            expressions[0]: Identifier[152,153] name="y"
            expressions[1]: Identifier[154,163] name="undefined"
          right: Literal[166,167] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    `${0 ? /c/ : /d/}`,
    typeof (a === f()),
    "abcdef".charAt([, 1] + ""),
    "xb".indexOf("abc"[1]),
    function() {
      return "ab";
    }()
      .length,
    [...a, "b"].join(),
    (y, -a) ?? 1,
    (y, z) ?? 1,
    (y, undefined) ?? 1
  ];
```

## prints {"mode":"minify"}: code

```
x=[`${0?/c/:/d/}`,typeof(a===f()),"abcdef".charAt([,1]+""),"xb".indexOf("abc"[1]),function(){return"ab"}().length,[...a,"b"].join(),(y,-a)??1,(y,z)??1,(y,undefined)??1];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=["/d/",typeof(a===f()),"a",1,2,[...a,"b"].join(),(y,-a),(y,z)??1,(y,1)];
```

## prints {"mode":"copy"}: code

```
x=[`${0?/c/:/d/}`,typeof(a===f()),"abcdef".charAt([,1]+""),"xb".indexOf("abc"[1]),function(){return"ab"}().length,[...a,"b"].join(),(y,-a)??1,(y,z)??1,(y,undefined)??1]

```
