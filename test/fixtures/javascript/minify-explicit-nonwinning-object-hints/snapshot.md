## tokenizes: tokens

```
comment[0,46|2,46|0,2]// function[55,63] name[64,69] ([69,70] name[70,73] ,[73,74] name[75,78] )[78,79] {[80,81] var[90,93] name[94,100] =[101,102] name[103,107] .[107,108] name[108,111] ([111,112] name[112,115] +/-[116,117] name[118,121] )[121,122] ;[122,123] function[133,141] name[142,152] ([152,153] name[153,154] )[154,155] {[156,157] return[170,176] name[177,178] </>/<=/>=[179,180] name[181,184] ;[184,185] }[194,195] function[205,213] name[214,224] ([224,225] name[225,226] )[226,227] {[228,229] return[242,248] name[249,250] </>/<=/>=[251,252] name[253,256] ;[256,257] }[266,267] function[277,285] name[286,296] ([296,297] name[297,298] )[298,299] {[300,301] return[314,320] name[321,331] ([331,332] name[332,333] )[333,334] ||[335,337] name[338,348] ([348,349] name[349,350] )[350,351] ;[351,352] }[361,362] function[372,380] name[381,390] ([390,391] name[391,392] )[392,393] {[394,395] if[408,410] ([411,412] !/~[412,413] name[413,423] ([423,424] name[424,425] )[425,426] )[426,427] return[428,434] name[435,436] ;[436,437] return[450,456] name[457,467] ([467,468] name[468,469] )[469,470] ?[471,472] name[473,476] :[477,478] name[479,482] ;[482,483] }[492,493] function[503,511] name[512,524] ([524,525] name[525,526] )[526,527] {[528,529] if[542,544] ([545,546] !/~[546,547] name[547,553] )[553,554] return[555,561] name[562,563] ;[563,564] return[577,583] name[584,585] +/-[586,587] name[588,594] *[595,596] name[597,601] .[601,602] name[602,606] ([606,607] ([607,608] name[608,609] +/-[610,611] name[612,615] )[615,616] /[617,618] name[619,625] )[625,626] ;[626,627] }[636,637] var[647,650] name[651,655] =[656,657] {[658,659] name[672,678] :[678,679] name[680,686] ,[686,687] name[700,703] :[703,704] name[705,708] ,[708,709] name[722,725] :[725,726] name[727,730] ,[730,731] name[744,753] :[753,754] name[755,764] ,[764,765] name[778,788] :[788,789] name[790,800] ,[800,801] name[814,824] :[824,825] name[826,836] ,[836,837] name[850,860] :[860,861] name[862,872] ,[872,873] name[886,898] :[898,899] name[900,912] }[921,922] ;[922,923] return[932,938] name[939,943] ;[943,944] }[953,954] name[963,970] .[970,971] name[971,974] ([974,975] string[975,1011|976,1010]="The result should be 0. And it is:" ,[1011,1012] name[1013,1018] ([1018,1019] num[1019,1020] ,[1020,1021] num[1021,1022] )[1022,1023] .[1023,1024] name[1024,1033] ([1033,1034] +/-[1034,1035] num[1035,1036] )[1036,1037] )[1037,1038] end=1039
```

## parses: tree

```
Program[0,1039] sourceType="module"
  body[0]: FunctionDeclaration[55,954]
    id: Identifier[64,69] name="Limit"
    params[0]: Identifier[70,73] name="min"
    params[1]: Identifier[75,78] name="max"
    body: BlockStatement[80,954]
      body[0]: VariableDeclaration[90,123] kind="var"
        declarations: VariableDeclarator[94,122]
          id: Identifier[94,100] name="length"
          init: CallExpression[103,122]
            callee: MemberExpression[103,111]
              object: Identifier[103,107] name="Math"
              property: Identifier[108,111] name="abs"
            arguments: BinaryExpression[112,121] operator="-"
              left: Identifier[112,115] name="min"
              right: Identifier[118,121] name="max"
      body[1]: FunctionDeclaration[133,195]
        id: Identifier[142,152] name="reachedMin"
        params: Identifier[153,154] name="n"
        body: BlockStatement[156,195]
          body: ReturnStatement[170,185]
            argument: BinaryExpression[177,184] operator="<"
              left: Identifier[177,178] name="n"
              right: Identifier[181,184] name="min"
      body[2]: FunctionDeclaration[205,267]
        id: Identifier[214,224] name="reachedMax"
        params: Identifier[225,226] name="n"
        body: BlockStatement[228,267]
          body: ReturnStatement[242,257]
            argument: BinaryExpression[249,256] operator=">"
              left: Identifier[249,250] name="n"
              right: Identifier[253,256] name="max"
      body[3]: FunctionDeclaration[277,362]
        id: Identifier[286,296] name="reachedAny"
        params: Identifier[297,298] name="n"
        body: BlockStatement[300,362]
          body: ReturnStatement[314,352]
            argument: LogicalExpression[321,351] operator="||"
              left: CallExpression[321,334]
                callee: Identifier[321,331] name="reachedMin"
                arguments: Identifier[332,333] name="n"
              right: CallExpression[338,351]
                callee: Identifier[338,348] name="reachedMax"
                arguments: Identifier[349,350] name="n"
      body[4]: FunctionDeclaration[372,493]
        id: Identifier[381,390] name="constrain"
        params: Identifier[391,392] name="n"
        body: BlockStatement[394,493]
          body[0]: IfStatement[408,437]
            test: UnaryExpression[412,426] prefix operator="!"
              argument: CallExpression[413,426]
                callee: Identifier[413,423] name="reachedAny"
                arguments: Identifier[424,425] name="n"
            consequent: ReturnStatement[428,437]
              argument: Identifier[435,436] name="n"
          body[1]: ReturnStatement[450,483]
            argument: ConditionalExpression[457,482]
              test: CallExpression[457,470]
                callee: Identifier[457,467] name="reachedMin"
                arguments: Identifier[468,469] name="n"
              consequent: Identifier[473,476] name="min"
              alternate: Identifier[479,482] name="max"
      body[5]: FunctionDeclaration[503,637]
        id: Identifier[512,524] name="removeOffset"
        params: Identifier[525,526] name="n"
        body: BlockStatement[528,637]
          body[0]: IfStatement[542,564]
            test: UnaryExpression[546,553] prefix operator="!"
              argument: Identifier[547,553] name="length"
            consequent: ReturnStatement[555,564]
              argument: Identifier[562,563] name="n"
          body[1]: ReturnStatement[577,627]
            argument: BinaryExpression[584,626] operator="-"
              left: Identifier[584,585] name="n"
              right: BinaryExpression[588,626] operator="*"
                left: Identifier[588,594] name="length"
                right: CallExpression[597,626]
                  callee: MemberExpression[597,606]
                    object: Identifier[597,601] name="Math"
                    property: Identifier[602,606] name="ceil"
                  arguments: BinaryExpression[607,625] operator="/"
                    left: BinaryExpression[608,615] operator="-"
                      left: Identifier[608,609] name="n"
                      right: Identifier[612,615] name="max"
                    right: Identifier[619,625] name="length"
      body[6]: VariableDeclaration[647,923] kind="var"
        declarations: VariableDeclarator[651,922]
          id: Identifier[651,655] name="self"
          init: ObjectExpression[658,922]
            properties[0]: Property[672,686] kind="init"
              key: Identifier[672,678] name="length"
              value: Identifier[680,686] name="length"
            properties[1]: Property[700,708] kind="init"
              key: Identifier[700,703] name="max"
              value: Identifier[705,708] name="max"
            properties[2]: Property[722,730] kind="init"
              key: Identifier[722,725] name="min"
              value: Identifier[727,730] name="min"
            properties[3]: Property[744,764] kind="init"
              key: Identifier[744,753] name="constrain"
              value: Identifier[755,764] name="constrain"
            properties[4]: Property[778,800] kind="init"
              key: Identifier[778,788] name="reachedAny"
              value: Identifier[790,800] name="reachedAny"
            properties[5]: Property[814,836] kind="init"
              key: Identifier[814,824] name="reachedMax"
              value: Identifier[826,836] name="reachedMax"
            properties[6]: Property[850,872] kind="init"
              key: Identifier[850,860] name="reachedMin"
              value: Identifier[862,872] name="reachedMin"
            properties[7]: Property[886,912] kind="init"
              key: Identifier[886,898] name="removeOffset"
              value: Identifier[900,912] name="removeOffset"
      body[7]: ReturnStatement[932,944]
        argument: Identifier[939,943] name="self"
  body[1]: ExpressionStatement[963,1038]
    expression: CallExpression[963,1038]
      callee: MemberExpression[963,974]
        object: Identifier[963,970] name="console"
        property: Identifier[971,974] name="log"
      arguments[0]: Literal[975,1011] value="The result should be 0. And it is:" raw="\"The result should be 0. And it is:\""
      arguments[1]: CallExpression[1013,1037]
        callee: MemberExpression[1013,1033]
          object: CallExpression[1013,1023]
            callee: Identifier[1013,1018] name="Limit"
            arguments[0]: Literal[1019,1020] value=0 raw="0"
            arguments[1]: Literal[1021,1022] value=3 raw="3"
          property: Identifier[1024,1033] name="constrain"
        arguments: UnaryExpression[1034,1036] prefix operator="-"
          argument: Literal[1035,1036] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function Limit(min, max) {
  var length = Math.abs(min - max);

  function reachedMin(n) {
    return n < min;
  }

  function reachedMax(n) {
    return n > max;
  }

  function reachedAny(n) {
    return reachedMin(n) || reachedMax(n);
  }

  function constrain(n) {
    if (!reachedAny(n)) return n;
    return reachedMin(n) ? min : max;
  }

  function removeOffset(n) {
    if (!length) return n;
    return n - length * Math.ceil((n - max) / length);
  }

  var self = {
    length: length,
    max: max,
    min: min,
    constrain: constrain,
    reachedAny: reachedAny,
    reachedMax: reachedMax,
    reachedMin: reachedMin,
    removeOffset: removeOffset,
  };
  return self;
}
console.log("The result should be 0. And it is:", Limit(0, 3).constrain(-1));
```

## prints {"mode":"minify"}: code

```
function Limit(min,max){var length=Math.abs(min-max);function reachedMin(n){return n<min}function reachedMax(n){return n>max}function reachedAny(n){return reachedMin(n)||reachedMax(n)}function constrain(n){if(!reachedAny(n))return n;return reachedMin(n)?min:max}function removeOffset(n){if(!length)return n;return n-length*Math.ceil((n-max)/length)}var self={length:length,max:max,min:min,constrain:constrain,reachedAny:reachedAny,reachedMax:reachedMax,reachedMin:reachedMin,removeOffset:removeOffset};return self}console.log("The result should be 0. And it is:",Limit(0,3).constrain(-1));
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"keep_fnames":false,"keep_classnames":false,"ecma":2020,"mode":"minify","sourceType":"script"}: code

```
function Limit(n,e){var r=Math.abs(n-e);function t(e){return e<n}function i(n){return n>e}function o(n){return t(n)||i(n)}return{length:r,max:e,min:n,constrain:function(r){return o(r)?t(r)?n:e:r},reachedAny:o,reachedMax:i,reachedMin:t,removeOffset:function(n){return r?n-r*Math.ceil((n-e)/r):n}}}console.log(`The result should be 0. And it is:`,Limit(0,3).constrain(-1));
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify","sourceType":"script"}: code

```
function Limit(n,e){var r=Math.abs(n-e);function t(e){return e<n}function i(n){return n>e}function o(n){return t(n)||i(n)}return{length:r,max:e,min:n,constrain:function(r){return o(r)?t(r)?n:e:r},reachedAny:o,reachedMax:i,reachedMin:t,removeOffset:function(n){return r?n-r*Math.ceil((n-e)/r):n}}}console.log(`The result should be 0. And it is:`,Limit(0,3).constrain(-1));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":{"keepFnames":true},"module":false}: code

```
function Limit(n,e){var r=Math.abs(n-e);function reachedMin(e){return e<n}function reachedMax(n){return n>e}function reachedAny(n){return reachedMin(n)||reachedMax(n)}return{length:r,max:e,min:n,constrain:function(r){return reachedAny(r)?reachedMin(r)?n:e:r},reachedAny:reachedAny,reachedMax:reachedMax,reachedMin:reachedMin,removeOffset:function(n){return r?n-r*Math.ceil((n-e)/r):n}}}console.log("The result should be 0. And it is:",Limit(0,3).constrain(-1));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"format":{"shorthand":false}}: code

```
function Limit(n,e){var r=Math.abs(n-e);function a(e){return e<n}function t(n){return n>e}function i(n){return a(n)||t(n)}return{length:r,max:e,min:n,constrain:function(r){return i(r)?a(r)?n:e:r},reachedAny:i,reachedMax:t,reachedMin:a,removeOffset:function(n){return r?n-r*Math.ceil((n-e)/r):n}}}console.log("The result should be 0. And it is:",Limit(0,3).constrain(-1));
```

## prints {"mode":"minify","compress":false,"mangle":true,"module":false}: code

```
function Limit(n,e){var r=Math.abs(n-e);function a(e){return e<n}function t(n){return n>e}function i(n){return a(n)||t(n)}function c(r){if(!i(r))return r;return a(r)?n:e}function h(n){if(!r)return n;return n-r*Math.ceil((n-e)/r)}var m={length:r,max:e,min:n,constrain:c,reachedAny:i,reachedMax:t,reachedMin:a,removeOffset:h};return m}console.log("The result should be 0. And it is:",Limit(0,3).constrain(-1));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":{"eval":true},"module":false}: code

```
function Limit(n,e){var r=Math.abs(n-e);function a(e){return e<n}function t(n){return n>e}function i(n){return a(n)||t(n)}return{length:r,max:e,min:n,constrain:function(r){return i(r)?a(r)?n:e:r},reachedAny:i,reachedMax:t,reachedMin:a,removeOffset:function(n){return r?n-r*Math.ceil((n-e)/r):n}}}console.log("The result should be 0. And it is:",Limit(0,3).constrain(-1));
```

## prints {"mode":"copy"}: code

```
// this the original code, just for comparison
        function Limit(min, max) {
        var length = Math.abs(min - max);

        function reachedMin(n) {
            return n < min;
        }

        function reachedMax(n) {
            return n > max;
        }

        function reachedAny(n) {
            return reachedMin(n) || reachedMax(n);
        }

        function constrain(n) {
            if (!reachedAny(n)) return n;
            return reachedMin(n) ? min : max;
        }

        function removeOffset(n) {
            if (!length) return n;
            return n - length * Math.ceil((n - max) / length);
        }

        var self = {
            length: length,
            max: max,
            min: min,
            constrain: constrain,
            reachedAny: reachedAny,
            reachedMax: reachedMax,
            reachedMin: reachedMin,
            removeOffset: removeOffset
        };
        return self;
        }
        console.log("The result should be 0. And it is:", Limit(0,3).constrain(-1))

```
