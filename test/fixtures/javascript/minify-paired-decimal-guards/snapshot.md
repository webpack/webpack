## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,22] ,[22,23] name[24,30] )[30,31] {[32,33] name[34,41] .[41,42] name[42,45] ([45,46] name[46,54] ==/!=/===/!==[55,58] name[59,65] )[65,66] ;[66,67] }[68,69] name[70,74] ([74,75] string[75,337|76,336]="00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000" ,[337,338] string[339,342|340,341]="0" .[342,343] name[343,349] ([349,350] num[350,353] )[353,354] )[354,355] ;[355,356] name[357,361] ([361,362] string[362,366|363,365]="\"" .[366,367] name[367,373] ([373,374] num[374,376] )[376,377] ,[377,378] string[379,383|380,382]="\"" .[383,384] name[384,390] ([390,391] num[391,393] )[393,394] )[394,395] ;[395,396] const[397,402] name[403,413] =[414,415] name[416,422] .[422,423] name[423,447] ([447,448] name[448,454] .[454,455] name[455,464] ,[464,465] string[466,475|467,474]="toFixed" )[475,476] ;[476,477] try[478,481] {[482,483] name[485,491] .[491,492] name[492,506] ([506,507] name[507,513] .[513,514] name[514,523] ,[523,524] string[525,534|526,533]="toFixed" ,[534,535] {[536,537] name[538,550] :[550,551] true[552,556] ,[556,557] name[558,561] :[561,562] function[563,571] ([572,573] )[573,574] {[575,576] name[579,586] .[586,587] name[587,590] ([590,591] string[591,596|592,595]="get" )[596,597] ;[597,598] return[601,607] function[608,616] ([617,618] name[618,624] )[624,625] {[626,627] name[628,635] .[635,636] name[636,639] ([639,640] string[640,646|641,645]="call" ,[646,647] name[648,654] ([654,655] this[655,659] )[659,660] ,[660,661] name[662,668] )[668,669] ;[669,670] return[671,677] string[678,691|679,690]="replacement" ;[691,692] }[693,694] ;[694,695] }[697,698] }[698,699] )[699,700] ;[700,701] name[703,707] ([707,708] string[708,729|709,728]="1.00000000000000000" ,[729,730] ([731,732] num[732,733] )[733,734] .[734,735] name[735,742] ([742,743] num[743,745] )[745,746] )[746,747] ;[747,748] }[749,750] finally[751,758] {[759,760] name[761,767] .[767,768] name[768,782] ([782,783] name[783,789] .[789,790] name[790,799] ,[799,800] string[801,810|802,809]="toFixed" ,[810,811] name[812,822] )[822,823] ;[823,824] }[825,826] end=827
```

## parses: tree

```
Program[0,827] sourceType="module"
  body[0]: FunctionDeclaration[0,69]
    id: Identifier[9,13] name="same"
    params[0]: Identifier[14,22] name="expected"
    params[1]: Identifier[24,30] name="actual"
    body: BlockStatement[32,69]
      body: ExpressionStatement[34,67]
        expression: CallExpression[34,66]
          callee: MemberExpression[34,45]
            object: Identifier[34,41] name="console"
            property: Identifier[42,45] name="log"
          arguments: BinaryExpression[46,65] operator="==="
            left: Identifier[46,54] name="expected"
            right: Identifier[59,65] name="actual"
  body[1]: ExpressionStatement[70,356]
    expression: CallExpression[70,355]
      callee: Identifier[70,74] name="same"
      arguments[0]: Literal[75,337] value="00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000" raw="\"00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000\""
      arguments[1]: CallExpression[339,354]
        callee: MemberExpression[339,349]
          object: Literal[339,342] value="0" raw="'0'"
          property: Identifier[343,349] name="repeat"
        arguments: Literal[350,353] value=260 raw="260"
  body[2]: ExpressionStatement[357,396]
    expression: CallExpression[357,395]
      callee: Identifier[357,361] name="same"
      arguments[0]: CallExpression[362,377]
        callee: MemberExpression[362,373]
          object: Literal[362,366] value="\"" raw="\"\\\"\""
          property: Identifier[367,373] name="repeat"
        arguments: Literal[374,376] value=30 raw="30"
      arguments[1]: CallExpression[379,394]
        callee: MemberExpression[379,390]
          object: Literal[379,383] value="\"" raw="\"\\\"\""
          property: Identifier[384,390] name="repeat"
        arguments: Literal[391,393] value=30 raw="30"
  body[3]: VariableDeclaration[397,477] kind="const"
    declarations: VariableDeclarator[403,476]
      id: Identifier[403,413] name="descriptor"
      init: CallExpression[416,476]
        callee: MemberExpression[416,447]
          object: Identifier[416,422] name="Object"
          property: Identifier[423,447] name="getOwnPropertyDescriptor"
        arguments[0]: MemberExpression[448,464]
          object: Identifier[448,454] name="Number"
          property: Identifier[455,464] name="prototype"
        arguments[1]: Literal[466,475] value="toFixed" raw="'toFixed'"
  body[4]: TryStatement[478,826]
    block: BlockStatement[482,750]
      body[0]: ExpressionStatement[485,701]
        expression: CallExpression[485,700]
          callee: MemberExpression[485,506]
            object: Identifier[485,491] name="Object"
            property: Identifier[492,506] name="defineProperty"
          arguments[0]: MemberExpression[507,523]
            object: Identifier[507,513] name="Number"
            property: Identifier[514,523] name="prototype"
          arguments[1]: Literal[525,534] value="toFixed" raw="'toFixed'"
          arguments[2]: ObjectExpression[536,699]
            properties[0]: Property[538,556] kind="init"
              key: Identifier[538,550] name="configurable"
              value: Literal[552,556] value=true raw="true"
            properties[1]: Property[558,698] kind="init"
              key: Identifier[558,561] name="get"
              value: FunctionExpression[563,698]
                body: BlockStatement[575,698]
                  body[0]: ExpressionStatement[579,598]
                    expression: CallExpression[579,597]
                      callee: MemberExpression[579,590]
                        object: Identifier[579,586] name="console"
                        property: Identifier[587,590] name="log"
                      arguments: Literal[591,596] value="get" raw="'get'"
                  body[1]: ReturnStatement[601,695]
                    argument: FunctionExpression[608,694]
                      params: Identifier[618,624] name="digits"
                      body: BlockStatement[626,694]
                        body[0]: ExpressionStatement[628,670]
                          expression: CallExpression[628,669]
                            callee: MemberExpression[628,639]
                              object: Identifier[628,635] name="console"
                              property: Identifier[636,639] name="log"
                            arguments[0]: Literal[640,646] value="call" raw="'call'"
                            arguments[1]: CallExpression[648,660]
                              callee: Identifier[648,654] name="Number"
                              arguments: ThisExpression[655,659]
                            arguments[2]: Identifier[662,668] name="digits"
                        body[1]: ReturnStatement[671,692]
                          argument: Literal[678,691] value="replacement" raw="'replacement'"
      body[1]: ExpressionStatement[703,748]
        expression: CallExpression[703,747]
          callee: Identifier[703,707] name="same"
          arguments[0]: Literal[708,729] value="1.00000000000000000" raw="'1.00000000000000000'"
          arguments[1]: CallExpression[731,746]
            callee: MemberExpression[731,742]
              object: Literal[732,733] value=1 raw="1"
              property: Identifier[735,742] name="toFixed"
            arguments: Literal[743,745] value=17 raw="17"
    finalizer: BlockStatement[759,826]
      body: ExpressionStatement[761,824]
        expression: CallExpression[761,823]
          callee: MemberExpression[761,782]
            object: Identifier[761,767] name="Object"
            property: Identifier[768,782] name="defineProperty"
          arguments[0]: MemberExpression[783,799]
            object: Identifier[783,789] name="Number"
            property: Identifier[790,799] name="prototype"
          arguments[1]: Literal[801,810] value="toFixed" raw="'toFixed'"
          arguments[2]: Identifier[812,822] name="descriptor"
```

## prints {"mode":"beautify"}: code

```
function same(expected, actual) {
  console.log(expected === actual);
}
same(
  "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
  "0".repeat(260)
);
same('"'.repeat(30), '"'.repeat(30));
const descriptor = Object.getOwnPropertyDescriptor(Number.prototype, "toFixed");
try {
  Object.defineProperty(
    Number.prototype,
    "toFixed",
    {
      configurable: true,
      get: function () {
        console.log("get");
        return function (digits) {
          console.log("call", Number(this), digits);
          return "replacement";
        };
      },
    }
  );
  same("1.00000000000000000", 1..toFixed(17));
} finally {
  Object.defineProperty(Number.prototype, "toFixed", descriptor);
}
```

## prints {"mode":"minify"}: code

```
function same(expected,actual){console.log(expected===actual)}same("00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","0".repeat(260));same('"'.repeat(30),'"'.repeat(30));const descriptor=Object.getOwnPropertyDescriptor(Number.prototype,"toFixed");try{Object.defineProperty(Number.prototype,"toFixed",{configurable:true,get:function(){console.log("get");return function(digits){console.log("call",Number(this),digits);return"replacement"}}});same("1.00000000000000000",1..toFixed(17))}finally{Object.defineProperty(Number.prototype,"toFixed",descriptor)}
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
function same(e,t){console.log(e===t)}same("00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","0".repeat(260)),same('"'.repeat(30),'"'.repeat(30));const descriptor=Object.getOwnPropertyDescriptor(Number.prototype,"toFixed");try{Object.defineProperty(Number.prototype,"toFixed",{configurable:!0,get:function(){return console.log("get"),function(e){return console.log("call",Number(this),e),"replacement"}}}),same("1.00000000000000000",1..toFixed(17))}finally{Object.defineProperty(Number.prototype,"toFixed",descriptor)}
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":false,"ecma":2020}: code

```
function same(expected,actual){console.log(expected===actual)}same("00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","0".repeat(260)),same('"'.repeat(30),'"'.repeat(30));const descriptor=Object.getOwnPropertyDescriptor(Number.prototype,"toFixed");try{Object.defineProperty(Number.prototype,"toFixed",{configurable:!0,get:function(){return console.log("get"),function(digits){return console.log("call",Number(this),digits),"replacement"}}}),same("1.00000000000000000",1..toFixed(17))}finally{Object.defineProperty(Number.prototype,"toFixed",descriptor)}
```

## prints {"mode":"copy"}: code

```
function same(expected, actual) { console.log(expected === actual); }
same("00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", '0'.repeat(260));
same("\"".repeat(30), "\"".repeat(30));
const descriptor = Object.getOwnPropertyDescriptor(Number.prototype, 'toFixed');
try {
 Object.defineProperty(Number.prototype, 'toFixed', { configurable: true, get: function () {
  console.log('get');
  return function (digits) { console.log('call', Number(this), digits); return 'replacement'; };
 }});
 same('1.00000000000000000', (1).toFixed(17));
} finally { Object.defineProperty(Number.prototype, 'toFixed', descriptor); }

```
