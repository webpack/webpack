## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] return[25,31] {[32,33] name[34,38] :[38,39] function[40,48] ([48,49] name[49,52] )[52,53] {[54,55] return[56,62] name[63,68] +/-[69,70] name[71,74] ;[74,75] }[76,77] ,[77,78] name[79,83] :[83,84] function[85,93] ([93,94] name[94,97] )[97,98] {[99,100] if[101,103] ([104,105] false[105,110] )[110,111] return[112,118] name[119,124] ;[124,125] return[126,132] name[133,136] ;[136,137] }[138,139] }[140,141] ;[141,142] }[143,144] var[145,148] name[149,155] =[156,157] name[158,164] ([164,165] string[165,168|166,167]="R" )[168,169] ;[169,170] name[171,178] .[178,179] name[179,182] ([182,183] name[183,189] .[189,190] name[190,194] ([194,195] string[195,198|196,197]="L" )[198,199] ,[199,200] name[201,207] .[207,208] name[208,212] ([212,213] string[213,216|214,215]="D" )[216,217] )[217,218] ;[218,219] function[220,228] name[229,235] ([235,236] name[236,241] )[241,242] {[243,244] return[245,251] function[252,260] ([260,261] name[261,266] )[266,267] {[268,269] if[270,272] ([273,274] false[274,279] )[279,280] name[281,288] .[288,289] name[289,292] ([292,293] name[293,298] )[298,299] ;[299,300] return[301,307] function[308,316] ([316,317] name[317,323] )[323,324] {[325,326] return[327,333] name[334,339] +/-[340,341] name[342,348] ;[348,349] }[350,351] ;[351,352] }[353,354] ;[354,355] }[356,357] name[358,365] .[365,366] name[366,369] ([369,370] name[370,376] ([376,377] num[377,379] )[379,380] ([380,381] num[381,382] )[382,383] ([383,384] num[384,385] )[385,386] )[386,387] ;[387,388] function[389,397] name[398,408] ([408,409] name[409,414] )[414,415] {[416,417] var[418,421] name[422,425] ;[425,426] {[427,428] name[429,432] name[433,437] =[438,439] num[440,441] ;[441,442] var[443,446] name[447,451] =[452,453] name[454,459] ;[459,460] name[461,464] =[465,466] function[467,475] ([475,476] )[476,477] {[478,479] return[480,486] name[487,491] +/-[492,493] name[494,498] ;[498,499] }[500,501] ;[501,502] }[503,504] return[505,511] name[512,515] ;[515,516] }[517,518] name[519,526] .[526,527] name[527,530] ([530,531] name[531,541] ([541,542] num[542,543] )[543,544] ([544,545] )[545,546] )[546,547] ;[547,548] function[549,557] name[558,564] ([564,565] name[565,570] )[570,571] {[572,573] try[574,577] {[578,579] throw[580,585] num[586,587] ;[587,588] }[589,590] catch[591,596] ([597,598] name[598,603] )[603,604] {[605,606] var[607,610] name[611,616] =[617,618] name[619,624] ;[624,625] return[626,632] function[633,641] ([641,642] )[642,643] {[644,645] return[646,652] name[653,658] +/-[659,660] name[661,666] ;[666,667] }[668,669] ;[669,670] }[671,672] }[673,674] name[675,682] .[682,683] name[683,686] ([686,687] name[687,693] ([693,694] num[694,695] )[695,696] ([696,697] )[697,698] )[698,699] ;[699,700] function[701,709] name[710,716] ([716,717] name[717,722] )[722,723] {[724,725] return[726,732] function[733,741] ([741,742] name[742,745] )[745,746] {[747,748] return[749,755] name[756,760] ([760,761] string[761,768|762,767]="value" )[768,769] +/-[770,771] name[772,775] ;[775,776] }[777,778] ;[778,779] }[780,781] name[782,789] .[789,790] name[790,793] ([793,794] name[794,800] ([800,801] num[801,802] )[802,803] ([803,804] num[804,805] )[805,806] )[806,807] ;[807,808] end=809
```

## parses: tree

```
Program[0,809] sourceType="module"
  body[0]: FunctionDeclaration[0,144]
    id: Identifier[9,15] name="record"
    params: Identifier[16,21] name="value"
    body: BlockStatement[23,144]
      body: ReturnStatement[25,142]
        argument: ObjectExpression[32,141]
          properties[0]: Property[34,77] kind="init"
            key: Identifier[34,38] name="live"
            value: FunctionExpression[40,77]
              params: Identifier[49,52] name="arg"
              body: BlockStatement[54,77]
                body: ReturnStatement[56,75]
                  argument: BinaryExpression[63,74] operator="+"
                    left: Identifier[63,68] name="value"
                    right: Identifier[71,74] name="arg"
          properties[1]: Property[79,139] kind="init"
            key: Identifier[79,83] name="dead"
            value: FunctionExpression[85,139]
              params: Identifier[94,97] name="arg"
              body: BlockStatement[99,139]
                body[0]: IfStatement[101,125]
                  test: Literal[105,110] value=false raw="false"
                  consequent: ReturnStatement[112,125]
                    argument: Identifier[119,124] name="value"
                body[1]: ReturnStatement[126,137]
                  argument: Identifier[133,136] name="arg"
  body[1]: VariableDeclaration[145,170] kind="var"
    declarations: VariableDeclarator[149,169]
      id: Identifier[149,155] name="result"
      init: CallExpression[158,169]
        callee: Identifier[158,164] name="record"
        arguments: Literal[165,168] value="R" raw="'R'"
  body[2]: ExpressionStatement[171,219]
    expression: CallExpression[171,218]
      callee: MemberExpression[171,182]
        object: Identifier[171,178] name="console"
        property: Identifier[179,182] name="log"
      arguments[0]: CallExpression[183,199]
        callee: MemberExpression[183,194]
          object: Identifier[183,189] name="result"
          property: Identifier[190,194] name="live"
        arguments: Literal[195,198] value="L" raw="'L'"
      arguments[1]: CallExpression[201,217]
        callee: MemberExpression[201,212]
          object: Identifier[201,207] name="result"
          property: Identifier[208,212] name="dead"
        arguments: Literal[213,216] value="D" raw="'D'"
  body[3]: FunctionDeclaration[220,357]
    id: Identifier[229,235] name="nested"
    params: Identifier[236,241] name="value"
    body: BlockStatement[243,357]
      body: ReturnStatement[245,355]
        argument: FunctionExpression[252,354]
          params: Identifier[261,266] name="first"
          body: BlockStatement[268,354]
            body[0]: IfStatement[270,300]
              test: Literal[274,279] value=false raw="false"
              consequent: ExpressionStatement[281,300]
                expression: CallExpression[281,299]
                  callee: MemberExpression[281,292]
                    object: Identifier[281,288] name="console"
                    property: Identifier[289,292] name="log"
                  arguments: Identifier[293,298] name="value"
            body[1]: ReturnStatement[301,352]
              argument: FunctionExpression[308,351]
                params: Identifier[317,323] name="second"
                body: BlockStatement[325,351]
                  body: ReturnStatement[327,349]
                    argument: BinaryExpression[334,348] operator="+"
                      left: Identifier[334,339] name="first"
                      right: Identifier[342,348] name="second"
  body[4]: ExpressionStatement[358,388]
    expression: CallExpression[358,387]
      callee: MemberExpression[358,369]
        object: Identifier[358,365] name="console"
        property: Identifier[366,369] name="log"
      arguments: CallExpression[370,386]
        callee: CallExpression[370,383]
          callee: CallExpression[370,380]
            callee: Identifier[370,376] name="nested"
            arguments: Literal[377,379] value=99 raw="99"
          arguments: Literal[381,382] value=1 raw="1"
        arguments: Literal[384,385] value=2 raw="2"
  body[5]: FunctionDeclaration[389,518]
    id: Identifier[398,408] name="structural"
    params: Identifier[409,414] name="value"
    body: BlockStatement[416,518]
      body[0]: VariableDeclaration[418,426] kind="var"
        declarations: VariableDeclarator[422,425]
          id: Identifier[422,425] name="out"
      body[1]: BlockStatement[427,504]
        body[0]: VariableDeclaration[429,442] kind="let"
          declarations: VariableDeclarator[433,441]
            id: Identifier[433,437] name="live"
            init: Literal[440,441] value=7 raw="7"
        body[1]: VariableDeclaration[443,460] kind="var"
          declarations: VariableDeclarator[447,459]
            id: Identifier[447,451] name="kept"
            init: Identifier[454,459] name="value"
        body[2]: ExpressionStatement[461,502]
          expression: AssignmentExpression[461,501] operator="="
            left: Identifier[461,464] name="out"
            right: FunctionExpression[467,501]
              body: BlockStatement[478,501]
                body: ReturnStatement[480,499]
                  argument: BinaryExpression[487,498] operator="+"
                    left: Identifier[487,491] name="live"
                    right: Identifier[494,498] name="kept"
      body[2]: ReturnStatement[505,516]
        argument: Identifier[512,515] name="out"
  body[6]: ExpressionStatement[519,548]
    expression: CallExpression[519,547]
      callee: MemberExpression[519,530]
        object: Identifier[519,526] name="console"
        property: Identifier[527,530] name="log"
      arguments: CallExpression[531,546]
        callee: CallExpression[531,544]
          callee: Identifier[531,541] name="structural"
          arguments: Literal[542,543] value=3 raw="3"
  body[7]: FunctionDeclaration[549,674]
    id: Identifier[558,564] name="caught"
    params: Identifier[565,570] name="value"
    body: BlockStatement[572,674]
      body: TryStatement[574,672]
        block: BlockStatement[578,590]
          body: ThrowStatement[580,588]
            argument: Literal[586,587] value=4 raw="4"
        handler: CatchClause[591,672]
          param: Identifier[598,603] name="error"
          body: BlockStatement[605,672]
            body[0]: VariableDeclaration[607,625] kind="var"
              declarations: VariableDeclarator[611,624]
                id: Identifier[611,616] name="saved"
                init: Identifier[619,624] name="error"
            body[1]: ReturnStatement[626,670]
              argument: FunctionExpression[633,669]
                body: BlockStatement[644,669]
                  body: ReturnStatement[646,667]
                    argument: BinaryExpression[653,666] operator="+"
                      left: Identifier[653,658] name="saved"
                      right: Identifier[661,666] name="value"
  body[8]: ExpressionStatement[675,700]
    expression: CallExpression[675,699]
      callee: MemberExpression[675,686]
        object: Identifier[675,682] name="console"
        property: Identifier[683,686] name="log"
      arguments: CallExpression[687,698]
        callee: CallExpression[687,696]
          callee: Identifier[687,693] name="caught"
          arguments: Literal[694,695] value=6 raw="6"
  body[9]: FunctionDeclaration[701,781]
    id: Identifier[710,716] name="pinned"
    params: Identifier[717,722] name="value"
    body: BlockStatement[724,781]
      body: ReturnStatement[726,779]
        argument: FunctionExpression[733,778]
          params: Identifier[742,745] name="arg"
          body: BlockStatement[747,778]
            body: ReturnStatement[749,776]
              argument: BinaryExpression[756,775] operator="+"
                left: CallExpression[756,769]
                  callee: Identifier[756,760] name="eval"
                  arguments: Literal[761,768] value="value" raw="'value'"
                right: Identifier[772,775] name="arg"
  body[10]: ExpressionStatement[782,808]
    expression: CallExpression[782,807]
      callee: MemberExpression[782,793]
        object: Identifier[782,789] name="console"
        property: Identifier[790,793] name="log"
      arguments: CallExpression[794,806]
        callee: CallExpression[794,803]
          callee: Identifier[794,800] name="pinned"
          arguments: Literal[801,802] value=5 raw="5"
        arguments: Literal[804,805] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
function record(value) {
  return {
    live: function (arg) {
      return value + arg;
    },
    dead: function (arg) {
      if (false) return value;
      return arg;
    },
  };
}
var result = record("R");
console.log(result.live("L"), result.dead("D"));
function nested(value) {
  return function (first) {
    if (false) console.log(value);
    return function (second) {
      return first + second;
    };
  };
}
console.log(nested(99)(1)(2));
function structural(value) {
  var out;
  {
    let live = 7;
    var kept = value;
    out = function () {
      return live + kept;
    };
  }
  return out;
}
console.log(structural(3)());
function caught(value) {
  try {
    throw 4;
  } catch (error) {
    var saved = error;
    return function () {
      return saved + value;
    };
  }
}
console.log(caught(6)());
function pinned(value) {
  return function (arg) {
    return eval("value") + arg;
  };
}
console.log(pinned(5)(6));
```

## prints {"mode":"minify"}: code

```
function record(value){return{live:function(arg){return value+arg},dead:function(arg){if(false)return value;return arg}}}var result=record("R");console.log(result.live("L"),result.dead("D"));function nested(value){return function(first){if(false)console.log(value);return function(second){return first+second}}}console.log(nested(99)(1)(2));function structural(value){var out;{let live=7;var kept=value;out=function(){return live+kept}}return out}console.log(structural(3)());function caught(value){try{throw 4}catch(error){var saved=error;return function(){return saved+value}}}console.log(caught(6)());function pinned(value){return function(arg){return eval("value")+arg}}console.log(pinned(5)(6));
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
function record(n){return{live:function(r){return n+r},dead:function(r){return r}}}var result=record(`R`);console.log(result.live(`L`),result.dead(`D`));function nested(n){return function(r){return function(n){return r+n}}}console.log(nested(99)(1)(2));function structural(n){var r,e=n;r=function(){return 7+e};return r}console.log(structural(3)());function caught(n){try{throw 4}catch(e){var r=e;return function(){return r+n}}}console.log(caught(6)());function pinned(value){return function(arg){return eval(`value`)+arg}}console.log(pinned(5)(6));
```

## prints {"compress":false,"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
function record(n){return{live:function(r){return n+r},dead:function(r){if(false)return n;return r}}}var result=record("R");console.log(result.live("L"),result.dead("D"));function nested(n){return function(r){if(false)console.log(n);return function(n){return r+n}}}console.log(nested(99)(1)(2));function structural(n){var r;{let t=7;var e=n;r=function(){return t+e}}return r}console.log(structural(3)());function caught(n){try{throw 4}catch(e){var r=e;return function(){return r+n}}}console.log(caught(6)());function pinned(value){return function(arg){return eval("value")+arg}}console.log(pinned(5)(6));
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
function record(value){return{live:function(arg){return value+arg},dead:function(arg){return arg}}}var result=record(`R`);console.log(result.live(`L`),result.dead(`D`));function nested(value){return function(first){return function(second){return first+second}}}console.log(nested(99)(1)(2));function structural(value){var out,kept=value;out=function(){return 7+kept};return out}console.log(structural(3)());function caught(value){try{throw 4}catch(error){var saved=error;return function(){return saved+value}}}console.log(caught(6)());function pinned(value){return function(arg){return eval(`value`)+arg}}console.log(pinned(5)(6));
```

## prints {"mode":"copy"}: code

```
function record(value) { return { live: function(arg) { return value + arg; }, dead: function(arg) { if (false) return value; return arg; } }; }
var result = record('R'); console.log(result.live('L'), result.dead('D'));
function nested(value) { return function(first) { if (false) console.log(value); return function(second) { return first + second; }; }; }
console.log(nested(99)(1)(2));
function structural(value) { var out; { let live = 7; var kept = value; out = function() { return live + kept; }; } return out; }
console.log(structural(3)());
function caught(value) { try { throw 4; } catch (error) { var saved = error; return function() { return saved + value; }; } }
console.log(caught(6)());
function pinned(value) { return function(arg) { return eval('value') + arg; }; }
console.log(pinned(5)(6));

```

## prints {"mode":"minify","compress":true,"mangle":true,"ecma":2020}: code

```
function record(n){return{live:function(r){return n+r},dead:function(r){return r}}}var result=record(`R`);console.log(result.live(`L`),result.dead(`D`));function nested(n){return function(r){return function(n){return r+n}}}console.log(nested(99)(1)(2));function structural(n){var r,e=n;r=function(){return 7+e};return r}console.log(structural(3)());function caught(n){try{throw 4}catch(e){var r=e;return function(){return r+n}}}console.log(caught(6)());function pinned(value){return function(arg){return eval(`value`)+arg}}console.log(pinned(5)(6));
```
