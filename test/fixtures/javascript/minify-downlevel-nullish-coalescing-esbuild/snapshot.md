## tokenizes: tokens

```
comment[0,85|2,85|0,2]// var[86,89] name[90,92] ,[92,93] name[94,96] ,[96,97] name[98,100] ;[100,101] const[102,107] name[108,111] =[112,113] [[114,115] ][115,116] ;[116,117] const[118,123] name[124,128] =[129,130] ([131,132] name[132,137] )[137,138] =>[139,141] {[142,143] name[146,149] .[149,150] name[150,154] ([154,155] name[155,160] )[160,161] ;[161,162] return[165,171] name[172,177] ;[177,178] }[179,180] ;[180,181] const[182,187] name[188,192] =[193,194] ([195,196] name[196,201] )[201,202] =>[203,205] {[206,207] if[210,212] ([213,214] name[214,219] ==/!=/===/!==[220,222] null[223,227] ?[228,229] name[230,235] :[236,237] false[238,243] )[243,244] return[245,251] string[252,257|253,256]="set" ;[257,258] return[261,267] name[268,273] ==/!=/===/!==[274,276] null[277,281] ?[282,283] name[284,289] :[290,291] name[292,296] ([296,297] string[297,306|298,305]="default" )[306,307] ;[307,308] }[309,310] ;[310,311] for[312,315] ([316,317] const[317,322] name[323,328] name[329,331] [[332,333] num[333,334] ,[334,335] string[336,338|337,337]="" ,[338,339] false[340,345] ,[345,346] null[347,351] ,[351,352] void[353,357] num[358,359] ,[359,360] string[361,364|362,363]="x" ][364,365] )[365,366] {[367,368] const[371,376] {[377,378] name[379,380] }[381,382] =[383,384] {[385,386] name[387,388] :[388,389] name[390,395] }[396,397] ;[397,398] name[401,408] .[408,409] name[409,412] ([412,413] name[413,417] ([417,418] name[418,423] )[423,424] ,[424,425] name[426,431] ==/!=/===/!==[432,434] null[435,439] ?[440,441] name[442,447] :[448,449] string[450,453|451,452]="d" ,[453,454] ([455,456] name[456,461] ==/!=/===/!==[462,464] null[465,469] ?[470,471] name[472,477] :[478,479] null[480,484] )[484,485] ==/!=/===/!==[486,489] null[490,494] ,[494,495] !/~[496,497] ([497,498] name[498,503] ==/!=/===/!==[504,506] null[507,511] ?[512,513] name[514,519] :[520,521] true[522,526] )[526,527] ,[527,528] ([529,530] name[530,532] =[533,534] ([535,536] name[536,538] =[539,540] name[541,545] ([545,546] name[546,547] )[547,548] )[548,549] ==/!=/===/!==[550,552] null[553,557] ?[558,559] name[560,562] :[563,564] name[565,569] ([569,570] string[570,573|571,572]="b" )[573,574] )[574,575] ==/!=/===/!==[576,578] null[579,583] ?[584,585] name[586,588] :[589,590] string[591,594|592,593]="c" ,[594,595] ([596,597] ([597,598] name[598,600] =[601,602] name[603,608] ==/!=/===/!==[609,611] null[612,616] ?[617,618] void[619,623] num[624,625] :[626,627] name[628,633] .[633,634] name[634,640] )[640,641] ==/!=/===/!==[642,644] null[645,649] ?[650,651] name[652,654] :[655,656] +/-[657,658] num[658,659] )[659,660] +/-[661,662] num[663,664] )[664,665] ;[665,666] name[669,674] ==/!=/===/!==[675,677] null[678,682] ?[683,684] name[685,690] :[691,692] name[693,697] ([697,698] string[698,706|699,705]="unread" )[706,707] ;[707,708] }[709,710] name[711,718] .[718,719] name[719,722] ([722,723] name[723,727] .[727,728] name[728,737] ([737,738] name[738,741] )[741,742] )[742,743] ;[743,744] end=745
```

## parses: tree

```
Program[0,745] sourceType="module"
  body[0]: VariableDeclaration[86,101] kind="var"
    declarations[0]: VariableDeclarator[90,92]
      id: Identifier[90,92] name="_a"
    declarations[1]: VariableDeclarator[94,96]
      id: Identifier[94,96] name="_b"
    declarations[2]: VariableDeclarator[98,100]
      id: Identifier[98,100] name="_c"
  body[1]: VariableDeclaration[102,117] kind="const"
    declarations: VariableDeclarator[108,116]
      id: Identifier[108,111] name="log"
      init: ArrayExpression[114,116]
  body[2]: VariableDeclaration[118,181] kind="const"
    declarations: VariableDeclarator[124,180]
      id: Identifier[124,128] name="note"
      init: ArrowFunctionExpression[131,180]
        params: Identifier[132,137] name="value"
        body: BlockStatement[142,180]
          body[0]: ExpressionStatement[146,162]
            expression: CallExpression[146,161]
              callee: MemberExpression[146,154]
                object: Identifier[146,149] name="log"
                property: Identifier[150,154] name="push"
              arguments: Identifier[155,160] name="value"
          body[1]: ReturnStatement[165,178]
            argument: Identifier[172,177] name="value"
  body[3]: VariableDeclaration[182,311] kind="const"
    declarations: VariableDeclarator[188,310]
      id: Identifier[188,192] name="pick"
      init: ArrowFunctionExpression[195,310]
        params: Identifier[196,201] name="value"
        body: BlockStatement[206,310]
          body[0]: IfStatement[210,258]
            test: ConditionalExpression[214,243]
              test: BinaryExpression[214,227] operator="!="
                left: Identifier[214,219] name="value"
                right: Literal[223,227] raw="null"
              consequent: Identifier[230,235] name="value"
              alternate: Literal[238,243] value=false raw="false"
            consequent: ReturnStatement[245,258]
              argument: Literal[252,257] value="set" raw="\"set\""
          body[1]: ReturnStatement[261,308]
            argument: ConditionalExpression[268,307]
              test: BinaryExpression[268,281] operator="!="
                left: Identifier[268,273] name="value"
                right: Literal[277,281] raw="null"
              consequent: Identifier[284,289] name="value"
              alternate: CallExpression[292,307]
                callee: Identifier[292,296] name="note"
                arguments: Literal[297,306] value="default" raw="\"default\""
  body[4]: ForOfStatement[312,710]
    left: VariableDeclaration[317,328] kind="const"
      declarations: VariableDeclarator[323,328]
        id: Identifier[323,328] name="value"
    right: ArrayExpression[332,365]
      elements[0]: Literal[333,334] value=0 raw="0"
      elements[1]: Literal[336,338] raw="\"\""
      elements[2]: Literal[340,345] value=false raw="false"
      elements[3]: Literal[347,351] raw="null"
      elements[4]: UnaryExpression[353,359] prefix operator="void"
        argument: Literal[358,359] value=0 raw="0"
      elements[5]: Literal[361,364] value="x" raw="\"x\""
    body: BlockStatement[367,710]
      body[0]: VariableDeclaration[371,398] kind="const"
        declarations: VariableDeclarator[377,397]
          id: ObjectPattern[377,382]
            properties: Property[379,380] shorthand kind="init"
              key: Identifier[379,380] name="a"
              value: Identifier[379,380] name="a"
          init: ObjectExpression[385,397]
            properties: Property[387,395] kind="init"
              key: Identifier[387,388] name="a"
              value: Identifier[390,395] name="value"
      body[1]: ExpressionStatement[401,666]
        expression: CallExpression[401,665]
          callee: MemberExpression[401,412]
            object: Identifier[401,408] name="console"
            property: Identifier[409,412] name="log"
          arguments[0]: CallExpression[413,424]
            callee: Identifier[413,417] name="pick"
            arguments: Identifier[418,423] name="value"
          arguments[1]: ConditionalExpression[426,453]
            test: BinaryExpression[426,439] operator="!="
              left: Identifier[426,431] name="value"
              right: Literal[435,439] raw="null"
            consequent: Identifier[442,447] name="value"
            alternate: Literal[450,453] value="d" raw="\"d\""
          arguments[2]: BinaryExpression[455,494] operator="==="
            left: ConditionalExpression[456,484]
              test: BinaryExpression[456,469] operator="!="
                left: Identifier[456,461] name="value"
                right: Literal[465,469] raw="null"
              consequent: Identifier[472,477] name="value"
              alternate: Literal[480,484] raw="null"
            right: Literal[490,494] raw="null"
          arguments[3]: UnaryExpression[496,527] prefix operator="!"
            argument: ConditionalExpression[498,526]
              test: BinaryExpression[498,511] operator="!="
                left: Identifier[498,503] name="value"
                right: Literal[507,511] raw="null"
              consequent: Identifier[514,519] name="value"
              alternate: Literal[522,526] value=true raw="true"
          arguments[4]: ConditionalExpression[529,594]
            test: BinaryExpression[529,583] operator="!="
              left: AssignmentExpression[530,574] operator="="
                left: Identifier[530,532] name="_b"
                right: ConditionalExpression[535,574]
                  test: BinaryExpression[535,557] operator="!="
                    left: AssignmentExpression[536,548] operator="="
                      left: Identifier[536,538] name="_a"
                      right: CallExpression[541,548]
                        callee: Identifier[541,545] name="note"
                        arguments: Identifier[546,547] name="a"
                    right: Literal[553,557] raw="null"
                  consequent: Identifier[560,562] name="_a"
                  alternate: CallExpression[565,574]
                    callee: Identifier[565,569] name="note"
                    arguments: Literal[570,573] value="b" raw="\"b\""
              right: Literal[579,583] raw="null"
            consequent: Identifier[586,588] name="_b"
            alternate: Literal[591,594] value="c" raw="\"c\""
          arguments[5]: BinaryExpression[596,664] operator="+"
            left: ConditionalExpression[597,659]
              test: BinaryExpression[597,649] operator="!="
                left: AssignmentExpression[598,640] operator="="
                  left: Identifier[598,600] name="_c"
                  right: ConditionalExpression[603,640]
                    test: BinaryExpression[603,616] operator="=="
                      left: Identifier[603,608] name="value"
                      right: Literal[612,616] raw="null"
                    consequent: UnaryExpression[619,625] prefix operator="void"
                      argument: Literal[624,625] value=0 raw="0"
                    alternate: MemberExpression[628,640]
                      object: Identifier[628,633] name="value"
                      property: Identifier[634,640] name="length"
                right: Literal[645,649] raw="null"
              consequent: Identifier[652,654] name="_c"
              alternate: UnaryExpression[657,659] prefix operator="-"
                argument: Literal[658,659] value=1 raw="1"
            right: Literal[663,664] value=1 raw="1"
      body[2]: ExpressionStatement[669,708]
        expression: ConditionalExpression[669,707]
          test: BinaryExpression[669,682] operator="!="
            left: Identifier[669,674] name="value"
            right: Literal[678,682] raw="null"
          consequent: Identifier[685,690] name="value"
          alternate: CallExpression[693,707]
            callee: Identifier[693,697] name="note"
            arguments: Literal[698,706] value="unread" raw="\"unread\""
  body[5]: ExpressionStatement[711,744]
    expression: CallExpression[711,743]
      callee: MemberExpression[711,722]
        object: Identifier[711,718] name="console"
        property: Identifier[719,722] name="log"
      arguments: CallExpression[723,742]
        callee: MemberExpression[723,737]
          object: Identifier[723,727] name="JSON"
          property: Identifier[728,737] name="stringify"
        arguments: Identifier[738,741] name="log"
```

## prints {"mode":"beautify"}: code

```
var _a, _b, _c;
const log = [];
const note = (value) => {
  log.push(value);
  return value;
};
const pick = (value) => {
  if (value != null ? value : false) return "set";
  return value != null ? value : note("default");
};
for (const value of [0, "", false, null, void 0, "x"]) {
  const { a } = { a: value };
  console.log(
    pick(value),
    value != null ? value : "d",
    (value != null ? value : null) === null,
    !(value != null ? value : true),
    (_b = (_a = note(a)) != null ? _a : note("b")) != null ? _b : "c",
    ((_c = value == null ? void 0 : value.length) != null ? _c : -1) + 1
  );
  value != null ? value : note("unread");
}
console.log(JSON.stringify(log));
```

## prints {"mode":"minify"}: code

```
var _a,_b,_c;const log=[];const note=value=>{log.push(value);return value};const pick=value=>{if(value!=null?value:false)return"set";return value!=null?value:note("default")};for(const value of[0,"",false,null,void 0,"x"]){const{a}={a:value};console.log(pick(value),value!=null?value:"d",(value!=null?value:null)===null,!(value!=null?value:true),(_b=(_a=note(a))!=null?_a:note("b"))!=null?_b:"c",((_c=value==null?void 0:value.length)!=null?_c:-1)+1);value!=null?value:note("unread")}console.log(JSON.stringify(log));
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020}}: code

```
var _a,_b,_c;const log=[],note=l=>(log.push(l),l),pick=l=>l?`set`:l??note(`default`);for(let a of[0,``,!1,null,void 0,`x`]){let{a:l}={a};console.log(pick(a),a??`d`,(a??null)===null,!(a??!0),(_b=(_a=note(l))!=null?_a:note(`b`))!=null?_b:`c`,((_c=a?.length)!=null?_c:-1)+1),a??note(`unread`)}console.log(JSON.stringify(log));
```

## prints {"mode":"minify","module":false,"ecma":2020,"toplevel":true,"compress":{"ecma":2020,"passes":2}}: code

```
var l,u,n;let e=[],a=l=>(e.push(l),l),v=l=>l?`set`:l??a(`default`);for(let e of[0,``,!1,null,void 0,`x`]){let{a:o}={a:e};console.log(v(e),e??`d`,(e??null)===null,!(e??!0),(u=(l=a(o))!=null?l:a(`b`))!=null?u:`c`,((n=e?.length)!=null?n:-1)+1),e??a(`unread`)}console.log(JSON.stringify(e));
```

## prints {"mode":"minify","module":false,"ecma":5,"mangle":false,"compress":{"ecma":5,"pure_getters":false,"pure_conversions":false}}: code

```
var _a,_b,_c;const log=[],note=value=>(log.push(value),value),pick=value=>value?"set":value!=null?value:note("default");for(let value of[0,"",!1,null,void 0,"x"]){let{a}={a:value};console.log(pick(value),value!=null?value:"d",(value!=null?value:null)===null,value!=null&&!value,(_b=(_a=note(a))!=null?_a:note("b"))!=null?_b:"c",((_c=value==null?void 0:value.length)!=null?_c:-1)+1),value!=null||note("unread")}console.log(JSON.stringify(log));
```

## prints {"mode":"copy"}: code

```
// _shared/downlevel/nullish-coalescing.js compiled by esbuild 0.27.7, target es2015.
var _a, _b, _c;
const log = [];
const note = (value) => {
  log.push(value);
  return value;
};
const pick = (value) => {
  if (value != null ? value : false) return "set";
  return value != null ? value : note("default");
};
for (const value of [0, "", false, null, void 0, "x"]) {
  const { a } = { a: value };
  console.log(pick(value), value != null ? value : "d", (value != null ? value : null) === null, !(value != null ? value : true), (_b = (_a = note(a)) != null ? _a : note("b")) != null ? _b : "c", ((_c = value == null ? void 0 : value.length) != null ? _c : -1) + 1);
  value != null ? value : note("unread");
}
console.log(JSON.stringify(log));

```
