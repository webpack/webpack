## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] switch[16,22] ([23,24] name[24,25] )[25,26] {[27,28] case[29,33] num[34,35] comment[36,45|38,43|36,38]/* :[45,46] return[47,53] name[54,55] ([55,56] )[56,57] ;[57,58] case[59,63] num[64,65] comment[66,75|68,73|66,68]/* :[75,76] return[77,83] name[84,85] ([85,86] )[86,87] ;[87,88] }[89,90] }[91,92] function[93,101] name[102,103] ([103,104] name[104,105] )[105,106] {[107,108] switch[109,115] ([116,117] name[117,118] )[118,119] {[120,121] case[122,126] num[127,128] :[128,129] return[130,136] name[137,138] ([138,139] )[139,140] ;[140,141] case[142,146] num[147,148] comment[149,158|151,156|149,151]/* :[158,159] return[160,166] name[167,168] ([168,169] )[169,170] ;[170,171] }[172,173] }[174,175] function[176,184] name[185,186] ([186,187] name[187,188] )[188,189] {[190,191] switch[192,198] ([199,200] name[200,201] )[201,202] {[203,204] case[205,209] num[210,211] :[211,212] return[213,219] name[220,223] `[223,224] template[224,225] `[225,226] ;[226,227] case[228,232] num[233,234] :[234,235] return[236,242] name[243,246] `[246,247] template[247,248] `[248,249] ;[249,250] }[251,252] }[253,254] function[255,263] name[264,265] ([265,266] name[266,267] )[267,268] {[269,270] switch[271,277] ([278,279] name[279,280] )[280,281] {[282,283] case[284,288] num[289,290] :[290,291] return[292,298] ([299,300] )[300,301] =>[302,304] name[305,308] `[308,309] template[309,310] `[310,311] ;[311,312] case[313,317] num[318,319] :[319,320] return[321,327] ([328,329] )[329,330] =>[331,333] name[334,337] `[337,338] template[338,339] `[339,340] ;[340,341] }[342,343] }[344,345] end=346
```

## parses: tree

```
Program[0,346] sourceType="module"
  body[0]: FunctionDeclaration[0,92]
    id: Identifier[9,10] name="a"
    params: Identifier[11,12] name="x"
    body: BlockStatement[14,92]
      body: SwitchStatement[16,90]
        discriminant: Identifier[24,25] name="x"
        cases[0]: SwitchCase[29,58]
          test: Literal[34,35] value=0 raw="0"
          consequent: ReturnStatement[47,58]
            argument: CallExpression[54,57]
              callee: Identifier[54,55] name="g"
        cases[1]: SwitchCase[59,88]
          test: Literal[64,65] value=1 raw="1"
          consequent: ReturnStatement[77,88]
            argument: CallExpression[84,87]
              callee: Identifier[84,85] name="g"
  body[1]: FunctionDeclaration[93,175]
    id: Identifier[102,103] name="b"
    params: Identifier[104,105] name="x"
    body: BlockStatement[107,175]
      body: SwitchStatement[109,173]
        discriminant: Identifier[117,118] name="x"
        cases[0]: SwitchCase[122,141]
          test: Literal[127,128] value=0 raw="0"
          consequent: ReturnStatement[130,141]
            argument: CallExpression[137,140]
              callee: Identifier[137,138] name="g"
        cases[1]: SwitchCase[142,171]
          test: Literal[147,148] value=1 raw="1"
          consequent: ReturnStatement[160,171]
            argument: CallExpression[167,170]
              callee: Identifier[167,168] name="g"
  body[2]: FunctionDeclaration[176,254]
    id: Identifier[185,186] name="c"
    params: Identifier[187,188] name="x"
    body: BlockStatement[190,254]
      body: SwitchStatement[192,252]
        discriminant: Identifier[200,201] name="x"
        cases[0]: SwitchCase[205,227]
          test: Literal[210,211] value=0 raw="0"
          consequent: ReturnStatement[213,227]
            argument: TaggedTemplateExpression[220,226]
              tag: Identifier[220,223] name="tag"
              quasi: TemplateLiteral[223,226]
                quasis: TemplateElement[224,225] value={"raw":"x","cooked":"x"} tail
        cases[1]: SwitchCase[228,250]
          test: Literal[233,234] value=1 raw="1"
          consequent: ReturnStatement[236,250]
            argument: TaggedTemplateExpression[243,249]
              tag: Identifier[243,246] name="tag"
              quasi: TemplateLiteral[246,249]
                quasis: TemplateElement[247,248] value={"raw":"x","cooked":"x"} tail
  body[3]: FunctionDeclaration[255,345]
    id: Identifier[264,265] name="d"
    params: Identifier[266,267] name="x"
    body: BlockStatement[269,345]
      body: SwitchStatement[271,343]
        discriminant: Identifier[279,280] name="x"
        cases[0]: SwitchCase[284,312]
          test: Literal[289,290] value=0 raw="0"
          consequent: ReturnStatement[292,312]
            argument: ArrowFunctionExpression[299,311] expression
              body: TaggedTemplateExpression[305,311]
                tag: Identifier[305,308] name="tag"
                quasi: TemplateLiteral[308,311]
                  quasis: TemplateElement[309,310] value={"raw":"x","cooked":"x"} tail
        cases[1]: SwitchCase[313,341]
          test: Literal[318,319] value=1 raw="1"
          consequent: ReturnStatement[321,341]
            argument: ArrowFunctionExpression[328,340] expression
              body: TaggedTemplateExpression[334,340]
                tag: Identifier[334,337] name="tag"
                quasi: TemplateLiteral[337,340]
                  quasis: TemplateElement[338,339] value={"raw":"x","cooked":"x"} tail
```

## prints {"mode":"beautify"}: code

```
function a(x) {
  switch (x) {
    case 0:
      return g();
    case 1:
      return g();
  }
}
function b(x) {
  switch (x) {
    case 0:
      return g();
    case 1:
      return g();
  }
}
function c(x) {
  switch (x) {
    case 0:
      return tag`x`;
    case 1:
      return tag`x`;
  }
}
function d(x) {
  switch (x) {
    case 0:
      return () => tag`x`;
    case 1:
      return () => tag`x`;
  }
}
```

## prints {"mode":"minify"}: code

```
function a(x){switch(x){case 0:return g();case 1:return g()}}function b(x){switch(x){case 0:return g();case 1:return g()}}function c(x){switch(x){case 0:return tag`x`;case 1:return tag`x`}}function d(x){switch(x){case 0:return()=>tag`x`;case 1:return()=>tag`x`}}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function a(t){switch(t){case 0/*!keep*/:case 1/*!keep*/:return g()}}function b(t){switch(t){case 0:case 1/*!keep*/:return g()}}function c(t){switch(t){case 0:return tag`x`;case 1:return tag`x`}}function d(t){switch(t){case 0:return()=>tag`x`;case 1:return()=>tag`x`}}
```

## prints {"mode":"copy"}: code

```
function a(x) { switch (x) { case 0 /*!keep*/: return g(); case 1 /*!keep*/: return g(); } }
function b(x) { switch (x) { case 0: return g(); case 1 /*!keep*/: return g(); } }
function c(x) { switch (x) { case 0: return tag`x`; case 1: return tag`x`; } }
function d(x) { switch (x) { case 0: return () => tag`x`; case 1: return () => tag`x`; } }

```
