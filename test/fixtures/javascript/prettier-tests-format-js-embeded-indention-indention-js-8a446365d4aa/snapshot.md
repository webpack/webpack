## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] template[5,31] ${[31,33] name[54,55] comment[76,86|78,86|76,78]// +/-[107,108] name[109,110] }[110,111] template[111,119] `[119,120] ;[120,121] name[123,124] =[125,126] name[127,133] .[133,134] name[134,137] `[137,138] template[138,164] ${[164,166] name[187,188] comment[209,219|211,219|209,211]// +/-[240,241] name[242,243] }[243,244] template[244,252] `[252,253] ;[253,254] name[256,257] =[258,259] name[261,264] `[264,265] template[265,300] ${[300,302] name[323,324] comment[345,355|347,355|345,347]// +/-[376,377] name[378,379] }[379,380] template[380,391] `[391,392] ;[392,393] name[395,396] =[397,398] name[400,404] `[404,405] template[405,432] ${[432,434] name[455,456] comment[477,487|479,487|477,479]// +/-[508,509] name[510,511] }[511,512] template[512,522] `[522,523] ;[523,524] name[526,527] =[528,529] name[531,534] `[534,535] template[535,555] ${[555,557] name[578,579] comment[600,610|602,610|600,602]// +/-[631,632] name[633,634] }[634,635] template[635,637] `[637,638] ;[638,639] end=640
```

## parses: tree

```
Program[0,640] sourceType="module"
  body[0]: ExpressionStatement[0,121]
    expression: AssignmentExpression[0,120] operator="="
      left: Identifier[0,1] name="_"
      right: TemplateLiteral[4,120]
        quasis[0]: TemplateElement[5,31] value={"raw":"\n  line\n                  ","cooked":"\n  line\n                  "}
        quasis[1]: TemplateElement[111,119] value={"raw":"\n  line\n","cooked":"\n  line\n"} tail
        expressions: BinaryExpression[54,110] operator="+"
          left: Identifier[54,55] name="a"
          right: Identifier[109,110] name="b"
  body[1]: ExpressionStatement[123,254]
    expression: AssignmentExpression[123,253] operator="="
      left: Identifier[123,124] name="_"
      right: TaggedTemplateExpression[127,253]
        tag: MemberExpression[127,137]
          object: Identifier[127,133] name="String"
          property: Identifier[134,137] name="raw"
        quasi: TemplateLiteral[137,253]
          quasis[0]: TemplateElement[138,164] value={"raw":"\n  line\n                  ","cooked":"\n  line\n                  "}
          quasis[1]: TemplateElement[244,252] value={"raw":"\n  line\n","cooked":"\n  line\n"} tail
          expressions: BinaryExpression[187,243] operator="+"
            left: Identifier[187,188] name="a"
            right: Identifier[242,243] name="b"
  body[2]: ExpressionStatement[256,393]
    expression: AssignmentExpression[256,392] operator="="
      left: Identifier[256,257] name="_"
      right: TaggedTemplateExpression[261,392]
        tag: Identifier[261,264] name="css"
        quasi: TemplateLiteral[264,392]
          quasis[0]: TemplateElement[265,300] value={"raw":"\n  a{\n    color:\n                  ","cooked":"\n  a{\n    color:\n                  "}
          quasis[1]: TemplateElement[380,391] value={"raw":"\n    ;\n  }\n","cooked":"\n    ;\n  }\n"} tail
          expressions: BinaryExpression[323,379] operator="+"
            left: Identifier[323,324] name="a"
            right: Identifier[378,379] name="b"
  body[3]: ExpressionStatement[395,524]
    expression: AssignmentExpression[395,523] operator="="
      left: Identifier[395,396] name="_"
      right: TaggedTemplateExpression[400,523]
        tag: Identifier[400,404] name="html"
        quasi: TemplateLiteral[404,523]
          quasis[0]: TemplateElement[405,432] value={"raw":"\n  <div>\n                  ","cooked":"\n  <div>\n                  "}
          quasis[1]: TemplateElement[512,522] value={"raw":"\n  </div>\n","cooked":"\n  </div>\n"} tail
          expressions: BinaryExpression[455,511] operator="+"
            left: Identifier[455,456] name="a"
            right: Identifier[510,511] name="b"
  body[4]: ExpressionStatement[526,639]
    expression: AssignmentExpression[526,638] operator="="
      left: Identifier[526,527] name="_"
      right: TaggedTemplateExpression[531,638]
        tag: Identifier[531,534] name="gql"
        quasi: TemplateLiteral[534,638]
          quasis[0]: TemplateElement[535,555] value={"raw":"\n\n                  ","cooked":"\n\n                  "}
          quasis[1]: TemplateElement[635,637] value={"raw":"\n\n","cooked":"\n\n"} tail
          expressions: BinaryExpression[578,634] operator="+"
            left: Identifier[578,579] name="a"
            right: Identifier[633,634] name="b"
```

## prints {"mode":"beautify"}: code

```
_ = `\n  line\n                  ${a + b}\n  line\n`;
_ = String.raw`
  line
                  ${a + b}
  line
`;
_ = css`
  a{
    color:
                  ${a + b}
    ;
  }
`;
_ = html`
  <div>
                  ${a + b}
  </div>
`;
_ = gql`

                  ${a + b}

`;
```

## prints {"mode":"minify"}: code

```
_=`\n  line\n                  ${a+b}\n  line\n`;_=String.raw`
  line
                  ${a+b}
  line
`;_=css`
  a{
    color:
                  ${a+b}
    ;
  }
`;_=html`
  <div>
                  ${a+b}
  </div>
`;_=gql`

                  ${a+b}

`;
```

## prints {"mode":"copy"}: code

```
_ = `
  line
                  ${
                    a
                    // comment
                    + b}
  line
`;

_ = String.raw`
  line
                  ${
                    a
                    // comment
                    + b}
  line
`;

_ =  css`
  a{
    color:
                  ${
                    a
                    // comment
                    + b}
    ;
  }
`;

_ =  html`
  <div>
                  ${
                    a
                    // comment
                    + b}
  </div>
`;

_ =  gql`

                  ${
                    a
                    // comment
                    + b}

`;

```
