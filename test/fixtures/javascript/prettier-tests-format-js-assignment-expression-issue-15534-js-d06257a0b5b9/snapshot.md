## tokenizes: tokens

```
name[0,6] [[6,7] string[7,19|8,18]="redirectTo" ][19,20] =[21,22] `[23,24] template[24,24] ${[24,26] name[26,32] .[32,33] name[33,41] .[41,42] name[42,50] }[50,51] template[51,51] ${[51,53] name[53,59] .[59,60] name[60,68] .[68,69] name[69,75] }[75,76] template[76,76] ${[76,78] name[78,84] .[84,85] name[85,93] .[93,94] name[94,98] }[98,99] template[99,99] `[99,100] ;[100,101] name[103,109] [[109,110] string[110,122|111,121]="redirectTo" ][122,123] [[123,124] string[124,137|125,136]="codePointAt" ][137,138] [[138,139] string[139,145|140,144]="name" ][145,146] =[147,148] `[151,152] template[152,152] ${[152,154] name[154,160] .[160,161] name[161,169] .[169,170] name[170,178] }[178,179] template[179,179] ${[179,181] name[181,187] .[187,188] name[188,196] .[196,197] name[197,203] }[203,204] template[204,204] ${[204,206] name[206,212] .[212,213] name[213,221] .[221,222] name[222,226] }[226,227] template[227,227] `[227,228] ;[228,229] name[231,237] .[237,238] name[238,248] .[248,249] name[249,252] .[252,253] name[253,256] .[256,257] name[257,259] .[259,260] name[260,265] [[265,266] string[266,271|267,270]="foo" ][271,272] .[272,273] name[273,276] =[277,278] `[281,282] template[282,282] ${[282,284] name[284,290] .[290,291] name[291,299] .[299,300] name[300,308] }[308,309] template[309,309] ${[309,311] name[311,317] .[317,318] name[318,326] .[326,327] name[327,333] }[333,334] template[334,334] ${[334,336] name[336,342] .[342,343] name[343,351] .[351,352] name[352,356] }[356,357] template[357,357] `[357,358] ;[358,359] end=360
```

## parses: tree

```
Program[0,360] sourceType="module"
  body[0]: ExpressionStatement[0,101]
    expression: AssignmentExpression[0,100] operator="="
      left: MemberExpression[0,20] computed
        object: Identifier[0,6] name="params"
        property: Literal[7,19] value="redirectTo" raw="\"redirectTo\""
      right: TemplateLiteral[23,100]
        quasis[0]: TemplateElement[24,24] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[51,51] value={"raw":"","cooked":""}
        quasis[2]: TemplateElement[76,76] value={"raw":"","cooked":""}
        quasis[3]: TemplateElement[99,99] value={"raw":"","cooked":""} tail
        expressions[0]: MemberExpression[26,50]
          object: MemberExpression[26,41]
            object: Identifier[26,32] name="window"
            property: Identifier[33,41] name="location"
          property: Identifier[42,50] name="pathname"
        expressions[1]: MemberExpression[53,75]
          object: MemberExpression[53,68]
            object: Identifier[53,59] name="window"
            property: Identifier[60,68] name="location"
          property: Identifier[69,75] name="search"
        expressions[2]: MemberExpression[78,98]
          object: MemberExpression[78,93]
            object: Identifier[78,84] name="window"
            property: Identifier[85,93] name="location"
          property: Identifier[94,98] name="hash"
  body[1]: ExpressionStatement[103,229]
    expression: AssignmentExpression[103,228] operator="="
      left: MemberExpression[103,146] computed
        object: MemberExpression[103,138] computed
          object: MemberExpression[103,123] computed
            object: Identifier[103,109] name="params"
            property: Literal[110,122] value="redirectTo" raw="\"redirectTo\""
          property: Literal[124,137] value="codePointAt" raw="\"codePointAt\""
        property: Literal[139,145] value="name" raw="\"name\""
      right: TemplateLiteral[151,228]
        quasis[0]: TemplateElement[152,152] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[179,179] value={"raw":"","cooked":""}
        quasis[2]: TemplateElement[204,204] value={"raw":"","cooked":""}
        quasis[3]: TemplateElement[227,227] value={"raw":"","cooked":""} tail
        expressions[0]: MemberExpression[154,178]
          object: MemberExpression[154,169]
            object: Identifier[154,160] name="window"
            property: Identifier[161,169] name="location"
          property: Identifier[170,178] name="pathname"
        expressions[1]: MemberExpression[181,203]
          object: MemberExpression[181,196]
            object: Identifier[181,187] name="window"
            property: Identifier[188,196] name="location"
          property: Identifier[197,203] name="search"
        expressions[2]: MemberExpression[206,226]
          object: MemberExpression[206,221]
            object: Identifier[206,212] name="window"
            property: Identifier[213,221] name="location"
          property: Identifier[222,226] name="hash"
  body[2]: ExpressionStatement[231,359]
    expression: AssignmentExpression[231,358] operator="="
      left: MemberExpression[231,276]
        object: MemberExpression[231,272] computed
          object: MemberExpression[231,265]
            object: MemberExpression[231,259]
              object: MemberExpression[231,256]
                object: MemberExpression[231,252]
                  object: MemberExpression[231,248]
                    object: Identifier[231,237] name="params"
                    property: Identifier[238,248] name="redirectTo"
                  property: Identifier[249,252] name="bar"
                property: Identifier[253,256] name="bar"
              property: Identifier[257,259] name="ba"
            property: Identifier[260,265] name="barab"
          property: Literal[266,271] value="foo" raw="\"foo\""
        property: Identifier[273,276] name="abr"
      right: TemplateLiteral[281,358]
        quasis[0]: TemplateElement[282,282] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[309,309] value={"raw":"","cooked":""}
        quasis[2]: TemplateElement[334,334] value={"raw":"","cooked":""}
        quasis[3]: TemplateElement[357,357] value={"raw":"","cooked":""} tail
        expressions[0]: MemberExpression[284,308]
          object: MemberExpression[284,299]
            object: Identifier[284,290] name="window"
            property: Identifier[291,299] name="location"
          property: Identifier[300,308] name="pathname"
        expressions[1]: MemberExpression[311,333]
          object: MemberExpression[311,326]
            object: Identifier[311,317] name="window"
            property: Identifier[318,326] name="location"
          property: Identifier[327,333] name="search"
        expressions[2]: MemberExpression[336,356]
          object: MemberExpression[336,351]
            object: Identifier[336,342] name="window"
            property: Identifier[343,351] name="location"
          property: Identifier[352,356] name="hash"
```

## prints {"mode":"beautify"}: code

```
params["redirectTo"] =
  `${window.location.pathname}${window.location.search}${window.location.hash}`;

params["redirectTo"]["codePointAt"]["name"] =
  `${window.location.pathname}${window.location.search}${window.location.hash}`;

params.redirectTo.bar.bar.ba.barab["foo"].abr =
  `${window.location.pathname}${window.location.search}${window.location.hash}`;
```

## prints {"mode":"minify"}: code

```
params["redirectTo"]=`${window.location.pathname}${window.location.search}${window.location.hash}`;params["redirectTo"]["codePointAt"]["name"]=`${window.location.pathname}${window.location.search}${window.location.hash}`;params.redirectTo.bar.bar.ba.barab["foo"].abr=`${window.location.pathname}${window.location.search}${window.location.hash}`;
```

## prints {"mode":"copy"}: code

```
params["redirectTo"] = `${window.location.pathname}${window.location.search}${window.location.hash}`;

params["redirectTo"]["codePointAt"]["name"] =
  `${window.location.pathname}${window.location.search}${window.location.hash}`;

params.redirectTo.bar.bar.ba.barab["foo"].abr =
  `${window.location.pathname}${window.location.search}${window.location.hash}`;

```
