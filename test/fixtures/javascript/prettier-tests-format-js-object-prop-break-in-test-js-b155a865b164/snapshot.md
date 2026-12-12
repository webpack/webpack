## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,20] ([20,21] {[21,22] string[25,36|26,35]="some-prop" :[36,37] this[38,42] .[42,43] name[43,48] .[48,49] name[49,96] }[97,98] )[98,99] ;[99,100] const[102,107] name[108,109] =[110,111] name[112,122] ([122,123] {[123,124] string[127,138|128,137]="some-prop" :[138,139] this[140,144] .[144,145] name[145,150] .[150,151] name[151,198] ==/!=/===/!==[199,202] true[203,207] }[208,209] )[209,210] ;[210,211] const[213,218] name[219,220] =[221,222] name[223,233] ([233,234] {[234,235] string[238,249|239,248]="some-prop" :[249,250] [[251,252] string[253,258|254,257]="foo" ,[258,259] string[260,265|261,264]="bar" ,[265,266] string[267,272|268,271]="foo" ,[272,273] string[274,279|275,278]="bar" ,[279,280] string[281,286|282,285]="foo" ,[286,287] string[288,293|289,292]="bar" ,[293,294] string[295,300|296,299]="foo" ,[300,301] string[302,307|303,306]="bar" ,[307,308] string[309,314|310,313]="foo" ][315,316] }[317,318] )[318,319] ;[319,320] const[322,327] name[328,329] =[330,331] name[332,342] ([342,343] {[343,344] string[347,358|348,357]="some-prop" :[358,359] ([360,361] )[361,362] =>[363,365] {[366,367] }[367,368] }[369,370] )[370,371] ;[371,372] const[374,379] name[380,381] =[382,383] name[384,394] ([394,395] {[395,396] string[399,410|400,409]="some-prop" :[410,411] function[412,420] name[421,424] ([424,425] )[425,426] {[427,428] }[428,429] }[430,431] )[431,432] ;[432,433] const[435,440] name[441,442] =[443,444] name[445,455] ([455,456] {[456,457] string[460,471|461,470]="some-prop" :[471,472] {[473,474] name[475,478] :[478,479] string[480,485|481,484]="bar" ,[485,486] name[487,490] :[490,491] string[492,497|493,496]="foo" ,[497,498] name[499,502] :[502,503] string[504,509|505,508]="bar" ,[509,510] name[511,514] :[514,515] string[516,521|517,520]="foo" ,[521,522] name[523,526] :[526,527] string[528,533|529,532]="bar" }[534,535] }[536,537] )[537,538] ;[538,539] const[541,546] name[547,548] =[549,550] name[551,561] ([561,562] {[562,563] string[566,577|567,576]="some-prop" :[577,578] name[579,641] ||[642,644] num[645,649] }[650,651] )[651,652] ;[652,653] const[655,660] name[661,662] =[663,664] {[665,666] name[667,670] :[670,671] string[672,677|673,676]="bar" ,[677,678] name[679,682] :[682,683] `[684,685] template[685,696] `[696,697] }[698,699] end=700
```

## parses: tree

```
Program[0,700] sourceType="module"
  body[0]: VariableDeclaration[0,100] kind="const"
    declarations: VariableDeclarator[6,99]
      id: Identifier[6,7] name="a"
      init: CallExpression[10,99]
        callee: Identifier[10,20] name="classnames"
        arguments: ObjectExpression[21,98]
          properties: Property[25,96] kind="init"
            key: Literal[25,36] value="some-prop" raw="\"some-prop\""
            value: MemberExpression[38,96]
              object: MemberExpression[38,48]
                object: ThisExpression[38,42]
                property: Identifier[43,48] name="state"
              property: Identifier[49,96] name="longLongLongLongLongLongLongLongLongTooLongProp"
  body[1]: VariableDeclaration[102,211] kind="const"
    declarations: VariableDeclarator[108,210]
      id: Identifier[108,109] name="b"
      init: CallExpression[112,210]
        callee: Identifier[112,122] name="classnames"
        arguments: ObjectExpression[123,209]
          properties: Property[127,207] kind="init"
            key: Literal[127,138] value="some-prop" raw="\"some-prop\""
            value: BinaryExpression[140,207] operator="==="
              left: MemberExpression[140,198]
                object: MemberExpression[140,150]
                  object: ThisExpression[140,144]
                  property: Identifier[145,150] name="state"
                property: Identifier[151,198] name="longLongLongLongLongLongLongLongLongTooLongProp"
              right: Literal[203,207] value=true raw="true"
  body[2]: VariableDeclaration[213,320] kind="const"
    declarations: VariableDeclarator[219,319]
      id: Identifier[219,220] name="c"
      init: CallExpression[223,319]
        callee: Identifier[223,233] name="classnames"
        arguments: ObjectExpression[234,318]
          properties: Property[238,316] kind="init"
            key: Literal[238,249] value="some-prop" raw="\"some-prop\""
            value: ArrayExpression[251,316]
              elements[0]: Literal[253,258] value="foo" raw="\"foo\""
              elements[1]: Literal[260,265] value="bar" raw="\"bar\""
              elements[2]: Literal[267,272] value="foo" raw="\"foo\""
              elements[3]: Literal[274,279] value="bar" raw="\"bar\""
              elements[4]: Literal[281,286] value="foo" raw="\"foo\""
              elements[5]: Literal[288,293] value="bar" raw="\"bar\""
              elements[6]: Literal[295,300] value="foo" raw="\"foo\""
              elements[7]: Literal[302,307] value="bar" raw="\"bar\""
              elements[8]: Literal[309,314] value="foo" raw="\"foo\""
  body[3]: VariableDeclaration[322,372] kind="const"
    declarations: VariableDeclarator[328,371]
      id: Identifier[328,329] name="d"
      init: CallExpression[332,371]
        callee: Identifier[332,342] name="classnames"
        arguments: ObjectExpression[343,370]
          properties: Property[347,368] kind="init"
            key: Literal[347,358] value="some-prop" raw="\"some-prop\""
            value: ArrowFunctionExpression[360,368]
              body: BlockStatement[366,368]
  body[4]: VariableDeclaration[374,433] kind="const"
    declarations: VariableDeclarator[380,432]
      id: Identifier[380,381] name="e"
      init: CallExpression[384,432]
        callee: Identifier[384,394] name="classnames"
        arguments: ObjectExpression[395,431]
          properties: Property[399,429] kind="init"
            key: Literal[399,410] value="some-prop" raw="\"some-prop\""
            value: FunctionExpression[412,429]
              id: Identifier[421,424] name="bar"
              body: BlockStatement[427,429]
  body[5]: VariableDeclaration[435,539] kind="const"
    declarations: VariableDeclarator[441,538]
      id: Identifier[441,442] name="f"
      init: CallExpression[445,538]
        callee: Identifier[445,455] name="classnames"
        arguments: ObjectExpression[456,537]
          properties: Property[460,535] kind="init"
            key: Literal[460,471] value="some-prop" raw="\"some-prop\""
            value: ObjectExpression[473,535]
              properties[0]: Property[475,485] kind="init"
                key: Identifier[475,478] name="foo"
                value: Literal[480,485] value="bar" raw="\"bar\""
              properties[1]: Property[487,497] kind="init"
                key: Identifier[487,490] name="bar"
                value: Literal[492,497] value="foo" raw="\"foo\""
              properties[2]: Property[499,509] kind="init"
                key: Identifier[499,502] name="foo"
                value: Literal[504,509] value="bar" raw="\"bar\""
              properties[3]: Property[511,521] kind="init"
                key: Identifier[511,514] name="bar"
                value: Literal[516,521] value="foo" raw="\"foo\""
              properties[4]: Property[523,533] kind="init"
                key: Identifier[523,526] name="foo"
                value: Literal[528,533] value="bar" raw="\"bar\""
  body[6]: VariableDeclaration[541,653] kind="const"
    declarations: VariableDeclarator[547,652]
      id: Identifier[547,548] name="g"
      init: CallExpression[551,652]
        callee: Identifier[551,561] name="classnames"
        arguments: ObjectExpression[562,651]
          properties: Property[566,649] kind="init"
            key: Literal[566,577] value="some-prop" raw="\"some-prop\""
            value: LogicalExpression[579,649] operator="||"
              left: Identifier[579,641] name="longLongLongLongLongLongLongLongLongLongLongLongLongTooLongVar"
              right: Literal[645,649] value=1337 raw="1337"
  body[7]: VariableDeclaration[655,699] kind="const"
    declarations: VariableDeclarator[661,699]
      id: Identifier[661,662] name="h"
      init: ObjectExpression[665,699]
        properties[0]: Property[667,677] kind="init"
          key: Identifier[667,670] name="foo"
          value: Literal[672,677] value="bar" raw="\"bar\""
        properties[1]: Property[679,697] kind="init"
          key: Identifier[679,682] name="baz"
          value: TemplateLiteral[684,697]
            quasis: TemplateElement[685,696] value={"raw":"Lorem\nipsum","cooked":"Lorem\nipsum"} tail
```

## prints {"mode":"beautify"}: code

```
const a =
  classnames(
    { "some-prop": this.state.longLongLongLongLongLongLongLongLongTooLongProp }
  );
const b =
  classnames(
    {
      "some-prop": this.state
          .longLongLongLongLongLongLongLongLongTooLongProp ===
        true
    }
  );
const c =
  classnames(
    {
      "some-prop": [
        "foo",
        "bar",
        "foo",
        "bar",
        "foo",
        "bar",
        "foo",
        "bar",
        "foo"
      ]
    }
  );
const d = classnames({ "some-prop": () => {} });
const e = classnames({ "some-prop": function bar() {} });
const f =
  classnames(
    {
      "some-prop": {
        foo: "bar",
        bar: "foo",
        foo: "bar",
        bar: "foo",
        foo: "bar"
      }
    }
  );
const g =
  classnames(
    {
      "some-prop": longLongLongLongLongLongLongLongLongLongLongLongLongTooLongVar ||
        1337
    }
  );
const h = { foo: "bar", baz: `Lorem\nipsum` };
```

## prints {"mode":"minify"}: code

```
const a=classnames({"some-prop":this.state.longLongLongLongLongLongLongLongLongTooLongProp});const b=classnames({"some-prop":this.state.longLongLongLongLongLongLongLongLongTooLongProp===true});const c=classnames({"some-prop":["foo","bar","foo","bar","foo","bar","foo","bar","foo"]});const d=classnames({"some-prop":()=>{}});const e=classnames({"some-prop":function bar(){}});const f=classnames({"some-prop":{foo:"bar",bar:"foo",foo:"bar",bar:"foo",foo:"bar"}});const g=classnames({"some-prop":longLongLongLongLongLongLongLongLongLongLongLongLongTooLongVar||1337});const h={foo:"bar",baz:`Lorem\nipsum`};
```

## prints {"mode":"copy"}: code

```
const a = classnames({
  "some-prop": this.state.longLongLongLongLongLongLongLongLongTooLongProp
});

const b = classnames({
  "some-prop": this.state.longLongLongLongLongLongLongLongLongTooLongProp === true
});

const c = classnames({
  "some-prop": [ "foo", "bar", "foo", "bar", "foo", "bar", "foo", "bar", "foo" ]
});

const d = classnames({
  "some-prop": () => {}
});

const e = classnames({
  "some-prop": function bar() {}
});

const f = classnames({
  "some-prop": { foo: "bar", bar: "foo", foo: "bar", bar: "foo", foo: "bar" }
});

const g = classnames({
  "some-prop": longLongLongLongLongLongLongLongLongLongLongLongLongTooLongVar || 1337
});

const h = { foo: "bar", baz: `Lorem
ipsum` }

```
