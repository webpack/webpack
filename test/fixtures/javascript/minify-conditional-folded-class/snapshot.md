## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] )[18,19] {[20,21] if[23,25] ([26,27] name[27,32] )[32,33] {[34,35] name[38,45] .[45,46] name[46,49] ([49,50] string[50,55|51,54]="yes" )[55,56] ;[56,57] ([60,61] class[61,66] {[67,68] name[69,75] {[76,77] name[78,85] .[85,86] name[86,89] ([89,90] string[90,97|91,96]="class" )[97,98] ;[98,99] }[100,101] }[102,103] )[103,104] ??[105,107] num[108,109] ;[109,110] }[112,113] else[114,118] {[119,120] name[123,130] .[130,131] name[131,134] ([134,135] string[135,139|136,138]="no" )[139,140] ;[140,141] }[143,144] }[145,146] name[147,150] ([150,151] true[151,155] )[155,156] ;[156,157] name[158,161] ([161,162] false[162,167] )[167,168] ;[168,169] function[170,178] name[179,188] ([188,189] name[189,194] )[194,195] {[196,197] if[199,201] ([202,203] name[203,208] )[208,209] name[210,217] .[217,218] name[218,221] ([221,222] string[222,227|223,226]="yes" )[227,228] ;[228,229] else[231,235] {[236,237] name[240,247] .[247,248] name[248,251] ([251,252] string[252,260|253,259]="prefix" )[260,261] ;[261,262] ([265,266] class[266,271] {[272,273] name[274,280] {[281,282] name[283,290] .[290,291] name[291,294] ([294,295] string[295,306|296,305]="alternate" )[306,307] ;[307,308] }[309,310] }[311,312] )[312,313] ||[314,316] num[317,318] ;[318,319] }[321,322] }[323,324] name[325,334] ([334,335] true[335,339] )[339,340] ;[340,341] name[342,351] ([351,352] false[352,357] )[357,358] ;[358,359] function[360,368] name[369,374] ([374,375] name[375,380] )[380,381] {[382,383] if[385,387] ([388,389] name[389,394] )[394,395] {[396,397] ([400,401] class[401,406] {[407,408] name[409,415] {[416,417] name[418,425] .[425,426] name[426,429] ([429,430] string[430,437|431,436]="first" )[437,438] ;[438,439] }[440,441] }[442,443] )[443,444] ??[445,447] num[448,449] ;[449,450] name[453,460] .[460,461] name[461,464] ([464,465] string[465,472|466,471]="after" )[472,473] ;[473,474] }[476,477] else[478,482] name[483,490] .[490,491] name[491,494] ([494,495] string[495,499|496,498]="no" )[499,500] ;[500,501] }[502,503] name[504,509] ([509,510] true[510,514] )[514,515] ;[515,516] name[517,522] ([522,523] false[523,528] )[528,529] ;[529,530] end=531
```

## parses: tree

```
Program[0,531] sourceType="module"
  body[0]: FunctionDeclaration[0,146]
    id: Identifier[9,12] name="run"
    params: Identifier[13,18] name="input"
    body: BlockStatement[20,146]
      body: IfStatement[23,144]
        test: Identifier[27,32] name="input"
        consequent: BlockStatement[34,113]
          body[0]: ExpressionStatement[38,57]
            expression: CallExpression[38,56]
              callee: MemberExpression[38,49]
                object: Identifier[38,45] name="console"
                property: Identifier[46,49] name="log"
              arguments: Literal[50,55] value="yes" raw="\"yes\""
          body[1]: ExpressionStatement[60,110]
            expression: LogicalExpression[60,109] operator="??"
              left: ClassExpression[61,103]
                body: ClassBody[67,103]
                  body: StaticBlock[69,101]
                    body: ExpressionStatement[78,99]
                      expression: CallExpression[78,98]
                        callee: MemberExpression[78,89]
                          object: Identifier[78,85] name="console"
                          property: Identifier[86,89] name="log"
                        arguments: Literal[90,97] value="class" raw="\"class\""
              right: Literal[108,109] value=0 raw="0"
        alternate: BlockStatement[119,144]
          body: ExpressionStatement[123,141]
            expression: CallExpression[123,140]
              callee: MemberExpression[123,134]
                object: Identifier[123,130] name="console"
                property: Identifier[131,134] name="log"
              arguments: Literal[135,139] value="no" raw="\"no\""
  body[1]: ExpressionStatement[147,157]
    expression: CallExpression[147,156]
      callee: Identifier[147,150] name="run"
      arguments: Literal[151,155] value=true raw="true"
  body[2]: ExpressionStatement[158,169]
    expression: CallExpression[158,168]
      callee: Identifier[158,161] name="run"
      arguments: Literal[162,167] value=false raw="false"
  body[3]: FunctionDeclaration[170,324]
    id: Identifier[179,188] name="alternate"
    params: Identifier[189,194] name="input"
    body: BlockStatement[196,324]
      body: IfStatement[199,322]
        test: Identifier[203,208] name="input"
        consequent: ExpressionStatement[210,229]
          expression: CallExpression[210,228]
            callee: MemberExpression[210,221]
              object: Identifier[210,217] name="console"
              property: Identifier[218,221] name="log"
            arguments: Literal[222,227] value="yes" raw="\"yes\""
        alternate: BlockStatement[236,322]
          body[0]: ExpressionStatement[240,262]
            expression: CallExpression[240,261]
              callee: MemberExpression[240,251]
                object: Identifier[240,247] name="console"
                property: Identifier[248,251] name="log"
              arguments: Literal[252,260] value="prefix" raw="\"prefix\""
          body[1]: ExpressionStatement[265,319]
            expression: LogicalExpression[265,318] operator="||"
              left: ClassExpression[266,312]
                body: ClassBody[272,312]
                  body: StaticBlock[274,310]
                    body: ExpressionStatement[283,308]
                      expression: CallExpression[283,307]
                        callee: MemberExpression[283,294]
                          object: Identifier[283,290] name="console"
                          property: Identifier[291,294] name="log"
                        arguments: Literal[295,306] value="alternate" raw="\"alternate\""
              right: Literal[317,318] value=0 raw="0"
  body[4]: ExpressionStatement[325,341]
    expression: CallExpression[325,340]
      callee: Identifier[325,334] name="alternate"
      arguments: Literal[335,339] value=true raw="true"
  body[5]: ExpressionStatement[342,359]
    expression: CallExpression[342,358]
      callee: Identifier[342,351] name="alternate"
      arguments: Literal[352,357] value=false raw="false"
  body[6]: FunctionDeclaration[360,503]
    id: Identifier[369,374] name="first"
    params: Identifier[375,380] name="input"
    body: BlockStatement[382,503]
      body: IfStatement[385,501]
        test: Identifier[389,394] name="input"
        consequent: BlockStatement[396,477]
          body[0]: ExpressionStatement[400,450]
            expression: LogicalExpression[400,449] operator="??"
              left: ClassExpression[401,443]
                body: ClassBody[407,443]
                  body: StaticBlock[409,441]
                    body: ExpressionStatement[418,439]
                      expression: CallExpression[418,438]
                        callee: MemberExpression[418,429]
                          object: Identifier[418,425] name="console"
                          property: Identifier[426,429] name="log"
                        arguments: Literal[430,437] value="first" raw="\"first\""
              right: Literal[448,449] value=0 raw="0"
          body[1]: ExpressionStatement[453,474]
            expression: CallExpression[453,473]
              callee: MemberExpression[453,464]
                object: Identifier[453,460] name="console"
                property: Identifier[461,464] name="log"
              arguments: Literal[465,472] value="after" raw="\"after\""
        alternate: ExpressionStatement[483,501]
          expression: CallExpression[483,500]
            callee: MemberExpression[483,494]
              object: Identifier[483,490] name="console"
              property: Identifier[491,494] name="log"
            arguments: Literal[495,499] value="no" raw="\"no\""
  body[7]: ExpressionStatement[504,516]
    expression: CallExpression[504,515]
      callee: Identifier[504,509] name="first"
      arguments: Literal[510,514] value=true raw="true"
  body[8]: ExpressionStatement[517,530]
    expression: CallExpression[517,529]
      callee: Identifier[517,522] name="first"
      arguments: Literal[523,528] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function run(input) {
  if (input) {
    console.log("yes");
    (
        class {
          static {
            console.log("class");
          }
        }
      ) ??
      0;
  } else {
    console.log("no");
  }
}
run(true);
run(false);
function alternate(input) {
  if (input) console.log("yes"); else {
    console.log("prefix");
    (
        class {
          static {
            console.log("alternate");
          }
        }
      ) ||
      0;
  }
}
alternate(true);
alternate(false);
function first(input) {
  if (input) {
    (
        class {
          static {
            console.log("first");
          }
        }
      ) ??
      0;
    console.log("after");
  } else console.log("no");
}
first(true);
first(false);
```

## prints {"mode":"minify"}: code

```
function run(input){if(input){console.log("yes");(class{static{console.log("class")}})??0}else{console.log("no")}}run(true);run(false);function alternate(input){if(input)console.log("yes");else{console.log("prefix");(class{static{console.log("alternate")}})||0}}alternate(true);alternate(false);function first(input){if(input){(class{static{console.log("first")}})??0;console.log("after")}else console.log("no")}first(true);first(false);
```

## prints {"mode":"minify","compress":{"sequences":false,"unused":false},"mangle":false}: code

```
function run(input){if(input){console.log("yes");(class{static{console.log("class")}})}else console.log("no")}run(!0);run(!1);function alternate(input){if(input)console.log("yes");else{console.log("prefix");(class{static{console.log("alternate")}})}}alternate(!0);alternate(!1);function first(input){if(input)(class{static{console.log("first")}}),console.log("after");else console.log("no")}first(!0);first(!1);
```

## prints {"mode":"minify","compress":{"sequences":false,"unused":false,"passes":2},"mangle":true,"toplevel":true}: code

```
function e(e){if(e){console.log("yes");(class{static{console.log("class")}})}else console.log("no")}e(!0);e(!1);function l(e){if(e)console.log("yes");else{console.log("prefix");(class{static{console.log("alternate")}})}}l(!0);l(!1);function o(e){if(e)(class{static{console.log("first")}}),console.log("after");else console.log("no")}o(!0);o(!1);
```

## prints {"mode":"minify","compress":{"sequences":false},"mangle":true,"format":{"semicolons":false}}: code

```
function run(e){if(e){console.log("yes");(class{static{console.log("class")}})}else console.log("no")}run(!0)
run(!1)
function alternate(e){if(e)console.log("yes")
else{console.log("prefix");(class{static{console.log("alternate")}})}}alternate(!0)
alternate(!1)
function first(e){if(e)(class{static{console.log("first")}}),console.log("after")
else console.log("no")}first(!0)
first(!1)

```

## prints {"mode":"copy"}: code

```
function run(input) {
 if (input) {
  console.log("yes");
  (class { static { console.log("class"); } }) ?? 0;
 } else {
  console.log("no");
 }
}
run(true);
run(false);
function alternate(input) {
 if (input) console.log("yes");
 else {
  console.log("prefix");
  (class { static { console.log("alternate"); } }) || 0;
 }
}
alternate(true);
alternate(false);
function first(input) {
 if (input) {
  (class { static { console.log("first"); } }) ?? 0;
  console.log("after");
 } else console.log("no");
}
first(true);
first(false);

```
