## tokenizes: tokens

```
comment[0,85|2,85|0,2]// var[86,89] name[90,92] ,[92,93] name[94,96] ,[96,97] name[98,100] ,[100,101] name[102,104] ,[104,105] name[106,108] ,[108,109] name[110,112] ;[112,113] const[114,119] name[120,123] =[124,125] [[126,127] ][127,128] ;[128,129] const[130,135] name[136,139] =[140,141] {[142,143] name[144,147] name[148,149] ([149,150] )[150,151] {[152,153] name[156,159] .[159,160] name[160,164] ([164,165] string[165,170|166,169]="get" )[170,171] ;[171,172] return[175,181] this[182,186] .[186,187] name[187,188] ;[188,189] }[190,191] ,[191,192] name[193,196] name[197,198] ([198,199] name[199,200] )[200,201] {[202,203] name[206,209] .[209,210] name[210,214] ([214,215] string[215,220|216,219]="set" +/-[221,222] name[223,224] )[224,225] ;[225,226] this[229,233] .[233,234] name[234,235] =[236,237] name[238,239] ;[239,240] }[241,242] }[243,244] ;[244,245] const[246,251] name[252,254] =[255,256] ([257,258] )[258,259] =>[260,262] {[263,264] name[267,270] .[270,271] name[271,275] ([275,276] string[276,280|277,279]="of" )[280,281] ;[281,282] return[285,291] name[292,295] ;[295,296] }[297,298] ;[298,299] for[300,303] ([304,305] const[305,310] name[311,316] name[317,319] [[320,321] null[321,325] ,[325,326] num[327,328] ,[328,329] num[330,331] ][331,332] )[332,333] {[334,335] name[338,341] .[341,342] name[342,343] =[344,345] name[346,351] ;[351,352] ([355,356] name[356,358] =[359,360] ([361,362] name[362,364] =[365,366] name[367,369] ([369,370] )[370,371] )[371,372] .[372,373] name[373,374] )[374,375] ==/!=/===/!==[376,378] null[379,383] ?[384,385] name[386,388] :[389,390] name[391,393] .[393,394] name[394,395] =[396,397] string[398,401|399,400]="n" ;[401,402] name[405,412] .[412,413] name[413,416] ([416,417] name[417,420] .[420,421] name[421,422] )[422,423] ;[423,424] name[427,430] .[430,431] name[431,432] =[433,434] name[435,440] ;[440,441] ([444,445] name[445,447] =[448,449] name[450,452] ([452,453] )[453,454] )[454,455] [[455,456] string[456,459|457,458]="v" ][459,460] ||[461,463] ([464,465] name[465,467] [[467,468] string[468,471|469,470]="v" ][471,472] =[473,474] string[475,478|476,477]="o" )[478,479] ;[479,480] name[483,490] .[490,491] name[491,494] ([494,495] name[495,498] .[498,499] name[499,500] )[500,501] ;[501,502] name[505,508] .[508,509] name[509,510] =[511,512] name[513,518] ;[518,519] ([522,523] name[523,525] =[526,527] name[528,530] ([530,531] )[531,532] )[532,533] .[533,534] name[534,535] &&[536,538] ([539,540] name[540,542] .[542,543] name[543,544] =[545,546] string[547,550|548,549]="a" )[550,551] ;[551,552] name[555,562] .[562,563] name[563,566] ([566,567] name[567,570] .[570,571] name[571,572] )[572,573] ;[573,574] name[577,580] name[581,586] =[587,588] name[589,594] ;[594,595] name[598,603] ==/!=/===/!==[604,606] null[607,611] ?[612,613] name[614,619] :[620,621] name[622,627] =[628,629] name[630,633] .[633,634] name[634,638] ([638,639] string[639,646|640,645]="local" )[646,647] ;[647,648] name[651,656] ||[657,659] ([660,661] name[661,666] =[667,668] string[669,673|670,672]="or" )[673,674] ;[674,675] name[678,683] &&[684,686] ([687,688] name[688,693] =[694,695] name[696,701] +/-[702,703] num[704,705] )[705,706] ;[706,707] if[710,712] ([713,714] name[714,719] ==/!=/===/!==[720,722] null[723,727] ?[728,729] name[730,735] :[736,737] name[738,743] =[744,745] num[746,747] )[747,748] name[749,756] .[756,757] name[757,760] ([760,761] name[761,766] )[766,767] ;[767,768] name[771,778] .[778,779] name[779,782] ([782,783] ([783,784] name[784,786] =[787,788] ([789,790] name[790,792] =[793,794] name[795,798] .[798,799] name[799,800] )[800,801] ==/!=/===/!==[802,804] null[805,809] ?[810,811] name[812,814] :[815,816] name[817,820] .[820,821] name[821,822] =[823,824] name[825,830] )[830,831] ==/!=/===/!==[832,834] null[835,839] ?[840,841] name[842,844] :[845,846] string[847,853|848,852]="none" )[853,854] ;[854,855] }[856,857] name[858,865] .[865,866] name[866,869] ([869,870] name[870,873] .[873,874] name[874,878] ([878,879] )[879,880] )[880,881] ;[881,882] end=883
```

## parses: tree

```
Program[0,883] sourceType="module"
  body[0]: VariableDeclaration[86,113] kind="var"
    declarations[0]: VariableDeclarator[90,92]
      id: Identifier[90,92] name="_a"
    declarations[1]: VariableDeclarator[94,96]
      id: Identifier[94,96] name="_b"
    declarations[2]: VariableDeclarator[98,100]
      id: Identifier[98,100] name="_c"
    declarations[3]: VariableDeclarator[102,104]
      id: Identifier[102,104] name="_d"
    declarations[4]: VariableDeclarator[106,108]
      id: Identifier[106,108] name="_e"
    declarations[5]: VariableDeclarator[110,112]
      id: Identifier[110,112] name="_f"
  body[1]: VariableDeclaration[114,129] kind="const"
    declarations: VariableDeclarator[120,128]
      id: Identifier[120,123] name="log"
      init: ArrayExpression[126,128]
  body[2]: VariableDeclaration[130,245] kind="const"
    declarations: VariableDeclarator[136,244]
      id: Identifier[136,139] name="box"
      init: ObjectExpression[142,244]
        properties[0]: Property[144,191] kind="get"
          key: Identifier[148,149] name="v"
          value: FunctionExpression[149,191]
            body: BlockStatement[152,191]
              body[0]: ExpressionStatement[156,172]
                expression: CallExpression[156,171]
                  callee: MemberExpression[156,164]
                    object: Identifier[156,159] name="log"
                    property: Identifier[160,164] name="push"
                  arguments: Literal[165,170] value="get" raw="\"get\""
              body[1]: ReturnStatement[175,189]
                argument: MemberExpression[182,188]
                  object: ThisExpression[182,186]
                  property: Identifier[187,188] name="x"
        properties[1]: Property[193,242] kind="set"
          key: Identifier[197,198] name="v"
          value: FunctionExpression[198,242]
            params: Identifier[199,200] name="y"
            body: BlockStatement[202,242]
              body[0]: ExpressionStatement[206,226]
                expression: CallExpression[206,225]
                  callee: MemberExpression[206,214]
                    object: Identifier[206,209] name="log"
                    property: Identifier[210,214] name="push"
                  arguments: BinaryExpression[215,224] operator="+"
                    left: Literal[215,220] value="set" raw="\"set\""
                    right: Identifier[223,224] name="y"
              body[1]: ExpressionStatement[229,240]
                expression: AssignmentExpression[229,239] operator="="
                  left: MemberExpression[229,235]
                    object: ThisExpression[229,233]
                    property: Identifier[234,235] name="x"
                  right: Identifier[238,239] name="y"
  body[3]: VariableDeclaration[246,299] kind="const"
    declarations: VariableDeclarator[252,298]
      id: Identifier[252,254] name="of"
      init: ArrowFunctionExpression[257,298]
        body: BlockStatement[263,298]
          body[0]: ExpressionStatement[267,282]
            expression: CallExpression[267,281]
              callee: MemberExpression[267,275]
                object: Identifier[267,270] name="log"
                property: Identifier[271,275] name="push"
              arguments: Literal[276,280] value="of" raw="\"of\""
          body[1]: ReturnStatement[285,296]
            argument: Identifier[292,295] name="box"
  body[4]: ForOfStatement[300,857]
    left: VariableDeclaration[305,316] kind="const"
      declarations: VariableDeclarator[311,316]
        id: Identifier[311,316] name="start"
    right: ArrayExpression[320,332]
      elements[0]: Literal[321,325] raw="null"
      elements[1]: Literal[327,328] value=0 raw="0"
      elements[2]: Literal[330,331] value=1 raw="1"
    body: BlockStatement[334,857]
      body[0]: ExpressionStatement[338,352]
        expression: AssignmentExpression[338,351] operator="="
          left: MemberExpression[338,343]
            object: Identifier[338,341] name="box"
            property: Identifier[342,343] name="x"
          right: Identifier[346,351] name="start"
      body[1]: ExpressionStatement[355,402]
        expression: ConditionalExpression[355,401]
          test: BinaryExpression[355,383] operator="!="
            left: AssignmentExpression[356,374] operator="="
              left: Identifier[356,358] name="_b"
              right: MemberExpression[361,374]
                object: AssignmentExpression[362,371] operator="="
                  left: Identifier[362,364] name="_a"
                  right: CallExpression[367,371]
                    callee: Identifier[367,369] name="of"
                property: Identifier[373,374] name="v"
            right: Literal[379,383] raw="null"
          consequent: Identifier[386,388] name="_b"
          alternate: AssignmentExpression[391,401] operator="="
            left: MemberExpression[391,395]
              object: Identifier[391,393] name="_a"
              property: Identifier[394,395] name="v"
            right: Literal[398,401] value="n" raw="\"n\""
      body[2]: ExpressionStatement[405,424]
        expression: CallExpression[405,423]
          callee: MemberExpression[405,416]
            object: Identifier[405,412] name="console"
            property: Identifier[413,416] name="log"
          arguments: MemberExpression[417,422]
            object: Identifier[417,420] name="box"
            property: Identifier[421,422] name="x"
      body[3]: ExpressionStatement[427,441]
        expression: AssignmentExpression[427,440] operator="="
          left: MemberExpression[427,432]
            object: Identifier[427,430] name="box"
            property: Identifier[431,432] name="x"
          right: Identifier[435,440] name="start"
      body[4]: ExpressionStatement[444,480]
        expression: LogicalExpression[444,479] operator="||"
          left: MemberExpression[444,460] computed
            object: AssignmentExpression[445,454] operator="="
              left: Identifier[445,447] name="_c"
              right: CallExpression[450,454]
                callee: Identifier[450,452] name="of"
            property: Literal[456,459] value="v" raw="\"v\""
          right: AssignmentExpression[465,478] operator="="
            left: MemberExpression[465,472] computed
              object: Identifier[465,467] name="_c"
              property: Literal[468,471] value="v" raw="\"v\""
            right: Literal[475,478] value="o" raw="\"o\""
      body[5]: ExpressionStatement[483,502]
        expression: CallExpression[483,501]
          callee: MemberExpression[483,494]
            object: Identifier[483,490] name="console"
            property: Identifier[491,494] name="log"
          arguments: MemberExpression[495,500]
            object: Identifier[495,498] name="box"
            property: Identifier[499,500] name="x"
      body[6]: ExpressionStatement[505,519]
        expression: AssignmentExpression[505,518] operator="="
          left: MemberExpression[505,510]
            object: Identifier[505,508] name="box"
            property: Identifier[509,510] name="x"
          right: Identifier[513,518] name="start"
      body[7]: ExpressionStatement[522,552]
        expression: LogicalExpression[522,551] operator="&&"
          left: MemberExpression[522,535]
            object: AssignmentExpression[523,532] operator="="
              left: Identifier[523,525] name="_d"
              right: CallExpression[528,532]
                callee: Identifier[528,530] name="of"
            property: Identifier[534,535] name="v"
          right: AssignmentExpression[540,550] operator="="
            left: MemberExpression[540,544]
              object: Identifier[540,542] name="_d"
              property: Identifier[543,544] name="v"
            right: Literal[547,550] value="a" raw="\"a\""
      body[8]: ExpressionStatement[555,574]
        expression: CallExpression[555,573]
          callee: MemberExpression[555,566]
            object: Identifier[555,562] name="console"
            property: Identifier[563,566] name="log"
          arguments: MemberExpression[567,572]
            object: Identifier[567,570] name="box"
            property: Identifier[571,572] name="x"
      body[9]: VariableDeclaration[577,595] kind="let"
        declarations: VariableDeclarator[581,594]
          id: Identifier[581,586] name="local"
          init: Identifier[589,594] name="start"
      body[10]: ExpressionStatement[598,648]
        expression: ConditionalExpression[598,647]
          test: BinaryExpression[598,611] operator="!="
            left: Identifier[598,603] name="local"
            right: Literal[607,611] raw="null"
          consequent: Identifier[614,619] name="local"
          alternate: AssignmentExpression[622,647] operator="="
            left: Identifier[622,627] name="local"
            right: CallExpression[630,647]
              callee: MemberExpression[630,638]
                object: Identifier[630,633] name="log"
                property: Identifier[634,638] name="push"
              arguments: Literal[639,646] value="local" raw="\"local\""
      body[11]: ExpressionStatement[651,675]
        expression: LogicalExpression[651,674] operator="||"
          left: Identifier[651,656] name="local"
          right: AssignmentExpression[661,673] operator="="
            left: Identifier[661,666] name="local"
            right: Literal[669,673] value="or" raw="\"or\""
      body[12]: ExpressionStatement[678,707]
        expression: LogicalExpression[678,706] operator="&&"
          left: Identifier[678,683] name="local"
          right: AssignmentExpression[688,705] operator="="
            left: Identifier[688,693] name="local"
            right: BinaryExpression[696,705] operator="+"
              left: Identifier[696,701] name="local"
              right: Literal[704,705] value=1 raw="1"
      body[13]: IfStatement[710,768]
        test: ConditionalExpression[714,747]
          test: BinaryExpression[714,727] operator="!="
            left: Identifier[714,719] name="local"
            right: Literal[723,727] raw="null"
          consequent: Identifier[730,735] name="local"
          alternate: AssignmentExpression[738,747] operator="="
            left: Identifier[738,743] name="local"
            right: Literal[746,747] value=0 raw="0"
        consequent: ExpressionStatement[749,768]
          expression: CallExpression[749,767]
            callee: MemberExpression[749,760]
              object: Identifier[749,756] name="console"
              property: Identifier[757,760] name="log"
            arguments: Identifier[761,766] name="local"
      body[14]: ExpressionStatement[771,855]
        expression: CallExpression[771,854]
          callee: MemberExpression[771,782]
            object: Identifier[771,778] name="console"
            property: Identifier[779,782] name="log"
          arguments: ConditionalExpression[783,853]
            test: BinaryExpression[783,839] operator="!="
              left: AssignmentExpression[784,830] operator="="
                left: Identifier[784,786] name="_f"
                right: ConditionalExpression[789,830]
                  test: BinaryExpression[789,809] operator="!="
                    left: AssignmentExpression[790,800] operator="="
                      left: Identifier[790,792] name="_e"
                      right: MemberExpression[795,800]
                        object: Identifier[795,798] name="box"
                        property: Identifier[799,800] name="y"
                    right: Literal[805,809] raw="null"
                  consequent: Identifier[812,814] name="_e"
                  alternate: AssignmentExpression[817,830] operator="="
                    left: MemberExpression[817,822]
                      object: Identifier[817,820] name="box"
                      property: Identifier[821,822] name="y"
                    right: Identifier[825,830] name="start"
              right: Literal[835,839] raw="null"
            consequent: Identifier[842,844] name="_f"
            alternate: Literal[847,853] value="none" raw="\"none\""
  body[5]: ExpressionStatement[858,882]
    expression: CallExpression[858,881]
      callee: MemberExpression[858,869]
        object: Identifier[858,865] name="console"
        property: Identifier[866,869] name="log"
      arguments: CallExpression[870,880]
        callee: MemberExpression[870,878]
          object: Identifier[870,873] name="log"
          property: Identifier[874,878] name="join"
```

## prints {"mode":"beautify"}: code

```
var _a, _b, _c, _d, _e, _f;
const log = [];
const box = {
  get v() {
    log.push("get");
    return this.x;
  },
  set v(y) {
    log.push("set" + y);
    this.x = y;
  },
};
const of = () => {
  log.push("of");
  return box;
};
for (const start of [null, 0, 1]) {
  box.x = start;
  (_b = (_a = of()).v) != null ? _b : _a.v = "n";
  console.log(box.x);
  box.x = start;
  (_c = of())["v"] || (_c["v"] = "o");
  console.log(box.x);
  box.x = start;
  (_d = of()).v && (_d.v = "a");
  console.log(box.x);
  let local = start;
  local != null ? local : local = log.push("local");
  local || (local = "or");
  local && (local = local + 1);
  if (local != null ? local : local = 0) console.log(local);
  console.log(
    (_f = (_e = box.y) != null ? _e : box.y = start) != null ? _f : "none"
  );
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var _a,_b,_c,_d,_e,_f;const log=[];const box={get v(){log.push("get");return this.x},set v(y){log.push("set"+y);this.x=y}};const of=()=>{log.push("of");return box};for(const start of[null,0,1]){box.x=start;(_b=(_a=of()).v)!=null?_b:_a.v="n";console.log(box.x);box.x=start;(_c=of())["v"]||(_c["v"]="o");console.log(box.x);box.x=start;(_d=of()).v&&(_d.v="a");console.log(box.x);let local=start;local!=null?local:local=log.push("local");local||(local="or");local&&(local=local+1);if(local!=null?local:local=0)console.log(local);console.log((_f=(_e=box.y)!=null?_e:box.y=start)!=null?_f:"none")}console.log(log.join());
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020}}: code

```
var _a,_b,_c,_d,_e,_f;const log=[],box={get v(){return log.push(`get`),this.x},set v(o){log.push(`set`+o),this.x=o}},of=()=>(log.push(`of`),box);for(let o of[null,0,1]){box.x=o,(_b=(_a=of()).v)??(_a.v=`n`),console.log(box.x),box.x=o,(_c=of()).v||(_c.v=`o`),console.log(box.x),box.x=o,(_d=of()).v&&(_d.v=`a`),console.log(box.x);let l=o;l??(l=log.push(`local`)),l||(l=`or`),l&&(l+=1);if(l!=null?l:l=0)console.log(l);console.log((_f=(_e=box.y)!=null?_e:box.y=o)!=null?_f:`none`)}console.log(log.join());
```

## prints {"mode":"minify","module":false,"ecma":2020,"toplevel":true,"compress":{"ecma":2020,"passes":2}}: code

```
var o,l,n,s,e,t;let u=[],c={get v(){return u.push(`get`),this.x},set v(o){u.push(`set`+o),this.x=o}},v=()=>(u.push(`of`),c);for(let g of[null,0,1]){c.x=g,(l=(o=v()).v)??(o.v=`n`),console.log(c.x),c.x=g,(n=v()).v||(n.v=`o`),console.log(c.x),c.x=g,(s=v()).v&&(s.v=`a`),console.log(c.x);let x=g;x??(x=u.push(`local`)),x||(x=`or`),x&&(x+=1);if(x!=null?x:x=0)console.log(x);console.log((t=(e=c.y)!=null?e:c.y=g)!=null?t:`none`)}console.log(u.join());
```

## prints {"mode":"minify","module":false,"ecma":5,"mangle":false,"compress":{"ecma":5,"pure_getters":false,"pure_conversions":false}}: code

```
var _a,_b,_c,_d,_e,_f;const log=[],box={get v(){return log.push("get"),this.x},set v(y){log.push("set"+y),this.x=y}},of=()=>(log.push("of"),box);for(let start of[null,0,1]){box.x=start,(_b=(_a=of()).v)!=null||(_a.v="n"),console.log(box.x),box.x=start,(_c=of()).v||(_c.v="o"),console.log(box.x),box.x=start,(_d=of()).v&&(_d.v="a"),console.log(box.x);let local=start;local!=null||(local=log.push("local")),local||(local="or"),local&&(local+=1);if(local!=null?local:local=0)console.log(local);console.log((_f=(_e=box.y)!=null?_e:box.y=start)!=null?_f:"none")}console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// _shared/downlevel/logical-assignment.js compiled by esbuild 0.27.7, target es2015.
var _a, _b, _c, _d, _e, _f;
const log = [];
const box = { get v() {
  log.push("get");
  return this.x;
}, set v(y) {
  log.push("set" + y);
  this.x = y;
} };
const of = () => {
  log.push("of");
  return box;
};
for (const start of [null, 0, 1]) {
  box.x = start;
  (_b = (_a = of()).v) != null ? _b : _a.v = "n";
  console.log(box.x);
  box.x = start;
  (_c = of())["v"] || (_c["v"] = "o");
  console.log(box.x);
  box.x = start;
  (_d = of()).v && (_d.v = "a");
  console.log(box.x);
  let local = start;
  local != null ? local : local = log.push("local");
  local || (local = "or");
  local && (local = local + 1);
  if (local != null ? local : local = 0) console.log(local);
  console.log((_f = (_e = box.y) != null ? _e : box.y = start) != null ? _f : "none");
}
console.log(log.join());

```
