## tokenizes: tokens

```
comment[0,52|2,52|0,2]// name[54,55] =[56,57] `[58,59] template[59,67] ${[67,69] name[69,78] &&[79,81] name[82,91] &&[92,94] name[95,104] &&[105,107] name[108,117] &&[118,120] name[121,130] ?[131,132] string[133,142|134,141]="content" :[143,144] string[145,147|146,146]="" }[147,148] template[148,155] `[155,156] ;[156,157] name[158,159] =[160,161] comment[162,175|164,173|162,164]/* `[176,177] template[177,185] ${[185,187] name[187,196] &&[197,199] name[200,209] &&[210,212] name[213,222] &&[223,225] name[226,235] &&[236,238] name[239,248] ?[249,250] string[251,260|252,259]="content" :[261,262] string[263,265|264,264]="" }[265,266] template[266,273] `[273,274] ;[274,275] name[276,277] =[278,279] comment[280,290|282,288|280,282]/* `[291,292] template[292,300] ${[300,302] name[302,311] &&[312,314] name[315,324] &&[325,327] name[328,337] &&[338,340] name[341,350] &&[351,353] name[354,363] ?[364,365] string[366,375|367,374]="content" :[376,377] string[378,380|379,379]="" }[380,381] template[381,388] `[388,389] ;[389,390] name[392,393] =[394,395] name[396,403] `[403,404] template[404,412] ${[412,414] name[414,423] &&[424,426] name[427,436] &&[437,439] name[440,449] &&[450,452] name[453,462] &&[463,465] name[466,475] ?[476,477] string[478,487|479,486]="content" :[488,489] string[490,492|491,491]="" }[492,493] template[493,500] `[500,501] ;[501,502] name[503,504] =[505,506] name[507,511] `[511,512] template[512,520] ${[520,522] name[522,531] &&[532,534] name[535,544] &&[545,547] name[548,557] &&[558,560] name[561,570] &&[571,573] name[574,583] ?[584,585] string[586,595|587,594]="content" :[596,597] string[598,600|599,599]="" }[600,601] template[601,608] `[608,609] ;[609,610] end=611
```

## parses: tree

```
Program[0,611] sourceType="module"
  body[0]: ExpressionStatement[54,157]
    expression: AssignmentExpression[54,156] operator="="
      left: Identifier[54,55] name="_"
      right: TemplateLiteral[58,156]
        quasis[0]: TemplateElement[59,67] value={"raw":"\n  <div>","cooked":"\n  <div>"}
        quasis[1]: TemplateElement[148,155] value={"raw":"</div>\n","cooked":"</div>\n"} tail
        expressions: ConditionalExpression[69,147]
          test: LogicalExpression[69,130] operator="&&"
            left: LogicalExpression[69,117] operator="&&"
              left: LogicalExpression[69,104] operator="&&"
                left: LogicalExpression[69,91] operator="&&"
                  left: Identifier[69,78] name="long_cond"
                  right: Identifier[82,91] name="long_cond"
                right: Identifier[95,104] name="long_cond"
              right: Identifier[108,117] name="long_cond"
            right: Identifier[121,130] name="long_cond"
          consequent: Literal[133,142] value="content" raw="\"content\""
          alternate: Literal[145,147] raw="\"\""
  body[1]: ExpressionStatement[158,275]
    expression: AssignmentExpression[158,274] operator="="
      left: Identifier[158,159] name="_"
      right: TemplateLiteral[176,274]
        quasis[0]: TemplateElement[177,185] value={"raw":"\n  <div>","cooked":"\n  <div>"}
        quasis[1]: TemplateElement[266,273] value={"raw":"</div>\n","cooked":"</div>\n"} tail
        expressions: ConditionalExpression[187,265]
          test: LogicalExpression[187,248] operator="&&"
            left: LogicalExpression[187,235] operator="&&"
              left: LogicalExpression[187,222] operator="&&"
                left: LogicalExpression[187,209] operator="&&"
                  left: Identifier[187,196] name="long_cond"
                  right: Identifier[200,209] name="long_cond"
                right: Identifier[213,222] name="long_cond"
              right: Identifier[226,235] name="long_cond"
            right: Identifier[239,248] name="long_cond"
          consequent: Literal[251,260] value="content" raw="\"content\""
          alternate: Literal[263,265] raw="\"\""
  body[2]: ExpressionStatement[276,390]
    expression: AssignmentExpression[276,389] operator="="
      left: Identifier[276,277] name="_"
      right: TemplateLiteral[291,389]
        quasis[0]: TemplateElement[292,300] value={"raw":"\n  <div>","cooked":"\n  <div>"}
        quasis[1]: TemplateElement[381,388] value={"raw":"</div>\n","cooked":"</div>\n"} tail
        expressions: ConditionalExpression[302,380]
          test: LogicalExpression[302,363] operator="&&"
            left: LogicalExpression[302,350] operator="&&"
              left: LogicalExpression[302,337] operator="&&"
                left: LogicalExpression[302,324] operator="&&"
                  left: Identifier[302,311] name="long_cond"
                  right: Identifier[315,324] name="long_cond"
                right: Identifier[328,337] name="long_cond"
              right: Identifier[341,350] name="long_cond"
            right: Identifier[354,363] name="long_cond"
          consequent: Literal[366,375] value="content" raw="\"content\""
          alternate: Literal[378,380] raw="\"\""
  body[3]: ExpressionStatement[392,502]
    expression: AssignmentExpression[392,501] operator="="
      left: Identifier[392,393] name="_"
      right: TaggedTemplateExpression[396,501]
        tag: Identifier[396,403] name="unknown"
        quasi: TemplateLiteral[403,501]
          quasis[0]: TemplateElement[404,412] value={"raw":"\n  <div>","cooked":"\n  <div>"}
          quasis[1]: TemplateElement[493,500] value={"raw":"</div>\n","cooked":"</div>\n"} tail
          expressions: ConditionalExpression[414,492]
            test: LogicalExpression[414,475] operator="&&"
              left: LogicalExpression[414,462] operator="&&"
                left: LogicalExpression[414,449] operator="&&"
                  left: LogicalExpression[414,436] operator="&&"
                    left: Identifier[414,423] name="long_cond"
                    right: Identifier[427,436] name="long_cond"
                  right: Identifier[440,449] name="long_cond"
                right: Identifier[453,462] name="long_cond"
              right: Identifier[466,475] name="long_cond"
            consequent: Literal[478,487] value="content" raw="\"content\""
            alternate: Literal[490,492] raw="\"\""
  body[4]: ExpressionStatement[503,610]
    expression: AssignmentExpression[503,609] operator="="
      left: Identifier[503,504] name="_"
      right: TaggedTemplateExpression[507,609]
        tag: Identifier[507,511] name="html"
        quasi: TemplateLiteral[511,609]
          quasis[0]: TemplateElement[512,520] value={"raw":"\n  <div>","cooked":"\n  <div>"}
          quasis[1]: TemplateElement[601,608] value={"raw":"</div>\n","cooked":"</div>\n"} tail
          expressions: ConditionalExpression[522,600]
            test: LogicalExpression[522,583] operator="&&"
              left: LogicalExpression[522,570] operator="&&"
                left: LogicalExpression[522,557] operator="&&"
                  left: LogicalExpression[522,544] operator="&&"
                    left: Identifier[522,531] name="long_cond"
                    right: Identifier[535,544] name="long_cond"
                  right: Identifier[548,557] name="long_cond"
                right: Identifier[561,570] name="long_cond"
              right: Identifier[574,583] name="long_cond"
            consequent: Literal[586,595] value="content" raw="\"content\""
            alternate: Literal[598,600] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
_ =
  `\n  <div>${long_cond && long_cond && long_cond && long_cond &&
    long_cond ? "content" : ""}</div>\n`;
_ =
  `\n  <div>${long_cond && long_cond && long_cond && long_cond &&
    long_cond ? "content" : ""}</div>\n`;
_ =
  `\n  <div>${long_cond && long_cond && long_cond && long_cond &&
    long_cond ? "content" : ""}</div>\n`;
_ = unknown`
  <div>${long_cond && long_cond && long_cond && long_cond && long_cond ? "content" : ""}</div>
`;
_ = html`
  <div>${long_cond && long_cond && long_cond && long_cond && long_cond ? "content" : ""}</div>
`;
```

## prints {"mode":"minify"}: code

```
_=`\n  <div>${long_cond&&long_cond&&long_cond&&long_cond&&long_cond?"content":""}</div>\n`;_=`\n  <div>${long_cond&&long_cond&&long_cond&&long_cond&&long_cond?"content":""}</div>\n`;_=`\n  <div>${long_cond&&long_cond&&long_cond&&long_cond&&long_cond?"content":""}</div>\n`;_=unknown`
  <div>${long_cond&&long_cond&&long_cond&&long_cond&&long_cond?"content":""}</div>
`;_=html`
  <div>${long_cond&&long_cond&&long_cond&&long_cond&&long_cond?"content":""}</div>
`;
```

## prints {"mode":"copy"}: code

```
// https://github.com/prettier/prettier/issues/18369

_ = `
  <div>${long_cond && long_cond && long_cond && long_cond && long_cond ? "content" : ""}</div>
`;
_ = /* comment */ `
  <div>${long_cond && long_cond && long_cond && long_cond && long_cond ? "content" : ""}</div>
`;
_ = /* HTML */ `
  <div>${long_cond && long_cond && long_cond && long_cond && long_cond ? "content" : ""}</div>
`;

_ = unknown`
  <div>${long_cond && long_cond && long_cond && long_cond && long_cond ? "content" : ""}</div>
`;
_ = html`
  <div>${long_cond && long_cond && long_cond && long_cond && long_cond ? "content" : ""}</div>
`;

```
