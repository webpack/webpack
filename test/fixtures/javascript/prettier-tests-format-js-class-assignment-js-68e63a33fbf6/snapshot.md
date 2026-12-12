## tokenizes: tokens

```
name[0,8] .[8,9] name[9,17] .[17,18] name[18,26] .[26,27] name[27,35] .[35,36] name[36,44] .[44,45] name[45,53] .[53,54] name[54,63] =[64,65] class[66,71] extends[72,79] ([80,81] name[84,92] .[92,93] name[93,101] .[101,102] name[102,110] .[110,111] name[111,119] .[119,120] name[120,128] .[128,129] name[129,137] .[137,138] name[138,147] )[148,149] {[150,151] name[154,160] ([161,162] )[162,163] {[164,165] name[170,177] .[177,178] name[178,181] ([181,182] string[182,187|183,186]="foo" )[187,188] ;[188,189] }[192,193] }[194,195] ;[195,196] name[198,201] =[202,203] class[204,209] extends[210,217] name[218,221] {[222,223] name[226,232] ([232,233] )[233,234] {[235,236] name[241,248] .[248,249] name[249,252] ([252,253] string[253,258|254,257]="foo" )[258,259] ;[259,260] }[263,264] }[265,266] ;[266,267] name[269,277] .[277,278] name[278,286] .[286,287] name[287,295] .[295,296] name[296,304] .[304,305] name[305,313] .[313,314] name[314,322] .[322,323] name[323,332] =[333,334] class[335,340] extends[341,348] name[349,352] {[353,354] name[357,363] ([363,364] )[364,365] {[366,367] name[372,379] .[379,380] name[380,383] ([383,384] string[384,389|385,388]="foo" )[389,390] ;[390,391] }[394,395] }[396,397] ;[397,398] name[400,403] =[404,405] class[406,411] extends[412,419] name[420,428] .[428,429] name[429,437] .[437,438] name[438,446] .[446,447] name[447,455] .[455,456] name[456,464] .[464,465] name[465,473] .[473,474] name[474,483] {[484,485] name[488,494] ([494,495] )[495,496] {[497,498] name[503,510] .[510,511] name[511,514] ([514,515] string[515,520|516,519]="foo" )[520,521] ;[521,522] }[525,526] }[527,528] ;[528,529] name[531,537] .[537,538] name[538,545] =[546,547] class[548,553] name[554,555] extends[556,563] name[564,565] {[566,567] name[570,576] ([577,578] )[578,579] {[580,581] name[586,593] .[593,594] name[594,597] ([597,598] string[598,603|599,602]="foo" )[603,604] ;[604,605] }[608,609] }[610,611] ;[611,612] end=613
```

## parses: tree

```
Program[0,613] sourceType="module"
  body[0]: ExpressionStatement[0,196]
    expression: AssignmentExpression[0,195] operator="="
      left: MemberExpression[0,63]
        object: MemberExpression[0,53]
          object: MemberExpression[0,44]
            object: MemberExpression[0,35]
              object: MemberExpression[0,26]
                object: MemberExpression[0,17]
                  object: Identifier[0,8] name="aaaaaaaa"
                  property: Identifier[9,17] name="bbbbbbbb"
                property: Identifier[18,26] name="cccccccc"
              property: Identifier[27,35] name="dddddddd"
            property: Identifier[36,44] name="eeeeeeee"
          property: Identifier[45,53] name="ffffffff"
        property: Identifier[54,63] name="gggggggg2"
      right: ClassExpression[66,195]
        superClass: MemberExpression[84,147]
          object: MemberExpression[84,137]
            object: MemberExpression[84,128]
              object: MemberExpression[84,119]
                object: MemberExpression[84,110]
                  object: MemberExpression[84,101]
                    object: Identifier[84,92] name="aaaaaaaa"
                    property: Identifier[93,101] name="bbbbbbbb"
                  property: Identifier[102,110] name="cccccccc"
                property: Identifier[111,119] name="dddddddd"
              property: Identifier[120,128] name="eeeeeeee"
            property: Identifier[129,137] name="ffffffff"
          property: Identifier[138,147] name="gggggggg1"
        body: ClassBody[150,195]
          body: MethodDefinition[154,193] kind="method"
            key: Identifier[154,160] name="method"
            value: FunctionExpression[161,193]
              body: BlockStatement[164,193]
                body: ExpressionStatement[170,189]
                  expression: CallExpression[170,188]
                    callee: MemberExpression[170,181]
                      object: Identifier[170,177] name="console"
                      property: Identifier[178,181] name="log"
                    arguments: Literal[182,187] value="foo" raw="\"foo\""
  body[1]: ExpressionStatement[198,267]
    expression: AssignmentExpression[198,266] operator="="
      left: Identifier[198,201] name="foo"
      right: ClassExpression[204,266]
        superClass: Identifier[218,221] name="bar"
        body: ClassBody[222,266]
          body: MethodDefinition[226,264] kind="method"
            key: Identifier[226,232] name="method"
            value: FunctionExpression[232,264]
              body: BlockStatement[235,264]
                body: ExpressionStatement[241,260]
                  expression: CallExpression[241,259]
                    callee: MemberExpression[241,252]
                      object: Identifier[241,248] name="console"
                      property: Identifier[249,252] name="log"
                    arguments: Literal[253,258] value="foo" raw="\"foo\""
  body[2]: ExpressionStatement[269,398]
    expression: AssignmentExpression[269,397] operator="="
      left: MemberExpression[269,332]
        object: MemberExpression[269,322]
          object: MemberExpression[269,313]
            object: MemberExpression[269,304]
              object: MemberExpression[269,295]
                object: MemberExpression[269,286]
                  object: Identifier[269,277] name="aaaaaaaa"
                  property: Identifier[278,286] name="bbbbbbbb"
                property: Identifier[287,295] name="cccccccc"
              property: Identifier[296,304] name="dddddddd"
            property: Identifier[305,313] name="eeeeeeee"
          property: Identifier[314,322] name="ffffffff"
        property: Identifier[323,332] name="gggggggg2"
      right: ClassExpression[335,397]
        superClass: Identifier[349,352] name="bar"
        body: ClassBody[353,397]
          body: MethodDefinition[357,395] kind="method"
            key: Identifier[357,363] name="method"
            value: FunctionExpression[363,395]
              body: BlockStatement[366,395]
                body: ExpressionStatement[372,391]
                  expression: CallExpression[372,390]
                    callee: MemberExpression[372,383]
                      object: Identifier[372,379] name="console"
                      property: Identifier[380,383] name="log"
                    arguments: Literal[384,389] value="foo" raw="\"foo\""
  body[3]: ExpressionStatement[400,529]
    expression: AssignmentExpression[400,528] operator="="
      left: Identifier[400,403] name="foo"
      right: ClassExpression[406,528]
        superClass: MemberExpression[420,483]
          object: MemberExpression[420,473]
            object: MemberExpression[420,464]
              object: MemberExpression[420,455]
                object: MemberExpression[420,446]
                  object: MemberExpression[420,437]
                    object: Identifier[420,428] name="aaaaaaaa"
                    property: Identifier[429,437] name="bbbbbbbb"
                  property: Identifier[438,446] name="cccccccc"
                property: Identifier[447,455] name="dddddddd"
              property: Identifier[456,464] name="eeeeeeee"
            property: Identifier[465,473] name="ffffffff"
          property: Identifier[474,483] name="gggggggg2"
        body: ClassBody[484,528]
          body: MethodDefinition[488,526] kind="method"
            key: Identifier[488,494] name="method"
            value: FunctionExpression[494,526]
              body: BlockStatement[497,526]
                body: ExpressionStatement[503,522]
                  expression: CallExpression[503,521]
                    callee: MemberExpression[503,514]
                      object: Identifier[503,510] name="console"
                      property: Identifier[511,514] name="log"
                    arguments: Literal[515,520] value="foo" raw="\"foo\""
  body[4]: ExpressionStatement[531,612]
    expression: AssignmentExpression[531,611] operator="="
      left: MemberExpression[531,545]
        object: Identifier[531,537] name="module"
        property: Identifier[538,545] name="exports"
      right: ClassExpression[548,611]
        id: Identifier[554,555] name="A"
        superClass: Identifier[564,565] name="B"
        body: ClassBody[566,611]
          body: MethodDefinition[570,609] kind="method"
            key: Identifier[570,576] name="method"
            value: FunctionExpression[577,609]
              body: BlockStatement[580,609]
                body: ExpressionStatement[586,605]
                  expression: CallExpression[586,604]
                    callee: MemberExpression[586,597]
                      object: Identifier[586,593] name="console"
                      property: Identifier[594,597] name="log"
                    arguments: Literal[598,603] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
aaaaaaaa.bbbbbbbb.cccccccc.dddddddd.eeeeeeee.ffffffff.gggggggg2 =
  class extends aaaaaaaa.bbbbbbbb.cccccccc.dddddddd.eeeeeeee.ffffffff
    .gggggggg1 {
    method() {
      console.log("foo");
    }
  };
foo =
  class extends bar {
    method() {
      console.log("foo");
    }
  };
aaaaaaaa.bbbbbbbb.cccccccc.dddddddd.eeeeeeee.ffffffff.gggggggg2 =
  class extends bar {
    method() {
      console.log("foo");
    }
  };
foo =
  class extends aaaaaaaa.bbbbbbbb.cccccccc.dddddddd.eeeeeeee.ffffffff
    .gggggggg2 {
    method() {
      console.log("foo");
    }
  };
module.exports =
  class A extends B {
    method() {
      console.log("foo");
    }
  };
```

## prints {"mode":"minify"}: code

```
aaaaaaaa.bbbbbbbb.cccccccc.dddddddd.eeeeeeee.ffffffff.gggggggg2=class extends aaaaaaaa.bbbbbbbb.cccccccc.dddddddd.eeeeeeee.ffffffff.gggggggg1{method(){console.log("foo")}};foo=class extends bar{method(){console.log("foo")}};aaaaaaaa.bbbbbbbb.cccccccc.dddddddd.eeeeeeee.ffffffff.gggggggg2=class extends bar{method(){console.log("foo")}};foo=class extends aaaaaaaa.bbbbbbbb.cccccccc.dddddddd.eeeeeeee.ffffffff.gggggggg2{method(){console.log("foo")}};module.exports=class A extends B{method(){console.log("foo")}};
```

## prints {"mode":"copy"}: code

```
aaaaaaaa.bbbbbbbb.cccccccc.dddddddd.eeeeeeee.ffffffff.gggggggg2 = class extends (
  aaaaaaaa.bbbbbbbb.cccccccc.dddddddd.eeeeeeee.ffffffff.gggggggg1
) {
  method () {
    console.log("foo");
  }
};

foo = class extends bar {
  method() {
    console.log("foo");
  }
};

aaaaaaaa.bbbbbbbb.cccccccc.dddddddd.eeeeeeee.ffffffff.gggggggg2 = class extends bar {
  method() {
    console.log("foo");
  }
};

foo = class extends aaaaaaaa.bbbbbbbb.cccccccc.dddddddd.eeeeeeee.ffffffff.gggggggg2 {
  method() {
    console.log("foo");
  }
};

module.exports = class A extends B {
  method () {
    console.log("foo");
  }
};

```
