## tokenizes: tokens

```
const[0,5] name[6,16] =[17,18] name[19,22] =>[23,25] {[26,27] const[30,35] name[36,37] =[38,39] name[40,43] .[43,44] name[44,55] ([55,56] )[56,57] .[57,58] name[58,65] ([65,66] regexp[66,74|67,72|73,74]=/[\W_]/g ,[74,75] string[76,78|77,77]="" )[78,79] ;[79,80] return[83,89] name[90,91] ==/!=/===/!==[92,95] name[96,97] .[97,98] name[98,103] ([103,104] string[104,106|105,105]="" )[106,107] .[107,108] name[108,115] ([115,116] )[116,117] .[117,118] name[118,122] ([122,123] string[123,125|124,124]="" )[125,126] ;[126,127] }[128,129] ;[129,130] const[132,137] name[138,151] =[152,153] name[154,157] ([157,158] )[158,159] .[159,160] name[160,170] ([170,171] )[171,172] .[172,173] name[173,176] ([176,177] )[177,178] name[180,186] ([186,187] name[187,192] .[192,193] name[193,195] ([195,196] num[196,197] )[197,198] .[198,199] name[199,205] ([205,206] )[206,207] .[207,208] name[208,212] ([212,213] )[213,214] )[214,215] .[215,216] name[216,220] ([220,221] string[221,233|222,232]="link text1" )[233,234] name[235,241] ([241,242] name[242,247] .[247,248] name[248,250] ([250,251] num[251,252] )[252,253] .[253,254] name[254,260] ([260,261] )[261,262] .[262,263] name[263,267] ([267,268] )[268,269] )[269,270] .[270,271] name[271,275] ([275,276] string[276,288|277,287]="link text2" )[288,289] name[290,296] ([296,297] name[297,302] .[302,303] name[303,305] ([305,306] num[306,307] )[307,308] .[308,309] name[309,315] ([315,316] )[316,317] .[317,318] name[318,322] ([322,323] )[323,324] )[324,325] .[325,326] name[326,330] ([330,331] string[331,343|332,342]="link text3" )[343,344] name[345,351] ([351,352] name[352,357] .[357,358] name[358,360] ([360,361] num[361,362] )[362,363] .[363,364] name[364,370] ([370,371] )[371,372] .[372,373] name[373,377] ([377,378] )[378,379] )[379,380] .[380,381] name[381,385] ([385,386] string[386,398|387,397]="link text4" )[398,399] end=400
```

## parses: tree

```
Program[0,400] sourceType="module"
  body[0]: VariableDeclaration[0,130] kind="const"
    declarations: VariableDeclarator[6,129]
      id: Identifier[6,16] name="palindrome"
      init: ArrowFunctionExpression[19,129]
        params: Identifier[19,22] name="str"
        body: BlockStatement[26,129]
          body[0]: VariableDeclaration[30,80] kind="const"
            declarations: VariableDeclarator[36,79]
              id: Identifier[36,37] name="s"
              init: CallExpression[40,79]
                callee: MemberExpression[40,65]
                  object: CallExpression[40,57]
                    callee: MemberExpression[40,55]
                      object: Identifier[40,43] name="str"
                      property: Identifier[44,55] name="toLowerCase"
                  property: Identifier[58,65] name="replace"
                arguments[0]: Literal[66,74] raw="/[\\W_]/g"
                arguments[1]: Literal[76,78] raw="''"
          body[1]: ReturnStatement[83,127]
            argument: BinaryExpression[90,126] operator="==="
              left: Identifier[90,91] name="s"
              right: CallExpression[96,126]
                callee: MemberExpression[96,122]
                  object: CallExpression[96,117]
                    callee: MemberExpression[96,115]
                      object: CallExpression[96,107]
                        callee: MemberExpression[96,103]
                          object: Identifier[96,97] name="s"
                          property: Identifier[98,103] name="split"
                        arguments: Literal[104,106] raw="''"
                      property: Identifier[108,115] name="reverse"
                  property: Identifier[118,122] name="join"
                arguments: Literal[123,125] raw="''"
  body[1]: VariableDeclaration[132,178] kind="const"
    declarations: VariableDeclarator[138,178]
      id: Identifier[138,151] name="apiCurrencies"
      init: CallExpression[154,178]
        callee: MemberExpression[154,176]
          object: CallExpression[154,172]
            callee: MemberExpression[154,170]
              object: CallExpression[154,159]
                callee: Identifier[154,157] name="api"
              property: Identifier[160,170] name="currencies"
          property: Identifier[173,176] name="all"
  body[2]: ExpressionStatement[180,234]
    expression: CallExpression[180,234]
      callee: MemberExpression[180,220]
        object: CallExpression[180,215]
          callee: Identifier[180,186] name="expect"
          arguments: CallExpression[187,214]
            callee: MemberExpression[187,212]
              object: CallExpression[187,207]
                callee: MemberExpression[187,205]
                  object: CallExpression[187,198]
                    callee: MemberExpression[187,195]
                      object: Identifier[187,192] name="cells"
                      property: Identifier[193,195] name="at"
                    arguments: Literal[196,197] value=1 raw="1"
                  property: Identifier[199,205] name="render"
              property: Identifier[208,212] name="text"
        property: Identifier[216,220] name="toBe"
      arguments: Literal[221,233] value="link text1" raw="'link text1'"
  body[3]: ExpressionStatement[235,289]
    expression: CallExpression[235,289]
      callee: MemberExpression[235,275]
        object: CallExpression[235,270]
          callee: Identifier[235,241] name="expect"
          arguments: CallExpression[242,269]
            callee: MemberExpression[242,267]
              object: CallExpression[242,262]
                callee: MemberExpression[242,260]
                  object: CallExpression[242,253]
                    callee: MemberExpression[242,250]
                      object: Identifier[242,247] name="cells"
                      property: Identifier[248,250] name="at"
                    arguments: Literal[251,252] value=2 raw="2"
                  property: Identifier[254,260] name="render"
              property: Identifier[263,267] name="text"
        property: Identifier[271,275] name="toBe"
      arguments: Literal[276,288] value="link text2" raw="'link text2'"
  body[4]: ExpressionStatement[290,344]
    expression: CallExpression[290,344]
      callee: MemberExpression[290,330]
        object: CallExpression[290,325]
          callee: Identifier[290,296] name="expect"
          arguments: CallExpression[297,324]
            callee: MemberExpression[297,322]
              object: CallExpression[297,317]
                callee: MemberExpression[297,315]
                  object: CallExpression[297,308]
                    callee: MemberExpression[297,305]
                      object: Identifier[297,302] name="cells"
                      property: Identifier[303,305] name="at"
                    arguments: Literal[306,307] value=3 raw="3"
                  property: Identifier[309,315] name="render"
              property: Identifier[318,322] name="text"
        property: Identifier[326,330] name="toBe"
      arguments: Literal[331,343] value="link text3" raw="'link text3'"
  body[5]: ExpressionStatement[345,399]
    expression: CallExpression[345,399]
      callee: MemberExpression[345,385]
        object: CallExpression[345,380]
          callee: Identifier[345,351] name="expect"
          arguments: CallExpression[352,379]
            callee: MemberExpression[352,377]
              object: CallExpression[352,372]
                callee: MemberExpression[352,370]
                  object: CallExpression[352,363]
                    callee: MemberExpression[352,360]
                      object: Identifier[352,357] name="cells"
                      property: Identifier[358,360] name="at"
                    arguments: Literal[361,362] value=4 raw="4"
                  property: Identifier[364,370] name="render"
              property: Identifier[373,377] name="text"
        property: Identifier[381,385] name="toBe"
      arguments: Literal[386,398] value="link text4" raw="'link text4'"
```

## prints {"mode":"beautify"}: code

```
const palindrome =
  str => {
    const s = str.toLowerCase().replace(/[\W_]/g, "");
    return s === s.split("").reverse().join("");
  };
const apiCurrencies = api().currencies().all();
expect(cells.at(1).render().text()).toBe("link text1");
expect(cells.at(2).render().text()).toBe("link text2");
expect(cells.at(3).render().text()).toBe("link text3");
expect(cells.at(4).render().text()).toBe("link text4");
```

## prints {"mode":"minify"}: code

```
const palindrome=str=>{const s=str.toLowerCase().replace(/[\W_]/g,"");return s===s.split("").reverse().join("")};const apiCurrencies=api().currencies().all();expect(cells.at(1).render().text()).toBe("link text1");expect(cells.at(2).render().text()).toBe("link text2");expect(cells.at(3).render().text()).toBe("link text3");expect(cells.at(4).render().text()).toBe("link text4");
```

## prints {"mode":"copy"}: code

```
const palindrome = str => {
  const s = str.toLowerCase().replace(/[\W_]/g, '');
  return s === s.split('').reverse().join('');
};

const apiCurrencies = api().currencies().all()

expect(cells.at(1).render().text()).toBe('link text1')
expect(cells.at(2).render().text()).toBe('link text2')
expect(cells.at(3).render().text()).toBe('link text3')
expect(cells.at(4).render().text()).toBe('link text4')

```
