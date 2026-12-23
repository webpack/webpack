## tokenizes: tokens

```
function[0,8] name[9,18] ([18,19] )[19,20] {[21,22] this[24,28] .[28,29] name[29,34] =[35,36] function[37,45] ([45,46] name[46,51] )[51,52] {[53,54] return[55,61] !/~[62,63] !/~[63,64] ([64,65] name[65,70] ||[71,73] name[74,79] ==/!=/===/!==[80,83] num[84,85] )[85,86] ;[86,87] }[88,89] ;[89,90] }[91,92] const[93,98] name[99,108] =[109,110] new[111,114] name[115,124] ([124,125] )[125,126] ;[126,127] const[128,133] name[134,141] =[142,143] {[144,145] name[146,153] ([153,154] )[154,155] {[156,157] throw[158,163] new[164,167] name[168,173] ([173,174] string[174,197|175,196]="unexpected conversion" )[197,198] ;[198,199] }[200,201] }[202,203] ;[203,204] name[205,212] .[212,213] name[213,216] ([216,217] [[217,218] num[218,219] ,[219,220] +/-[221,222] num[222,223] ,[223,224] null[225,229] ,[229,230] name[231,240] ,[240,241] false[242,247] ,[247,248] name[249,252] ,[252,253] string[254,256|255,255]="" ,[256,257] num[258,259] ,[259,260] string[261,265|262,264]="ok" ,[265,266] name[267,274] ,[274,275] name[276,282] ([282,283] string[283,290|284,289]="value" )[290,291] ][291,292] .[292,293] name[293,296] ([296,297] name[297,302] =>[303,305] name[306,315] .[315,316] name[316,321] ([321,322] name[322,327] )[327,328] )[328,329] .[329,330] name[330,334] ([334,335] string[335,338|336,337]="," )[338,339] )[339,340] ;[340,341] function[342,350] name[351,356] ([356,357] name[357,362] )[362,363] {[364,365] return[366,372] name[373,378] ||[379,381] name[382,387] ==/!=/===/!==[388,391] num[392,393] ;[393,394] }[395,396] function[397,405] name[406,415] ([415,416] name[416,420] ,[420,421] name[422,427] )[427,428] {[429,430] return[431,437] !/~[438,439] !/~[439,440] ([440,441] name[441,445] ||[446,448] name[449,454] ==/!=/===/!==[455,458] num[459,460] )[460,461] ;[461,462] }[463,464] function[465,473] name[474,486] ([486,487] name[487,492] )[492,493] {[494,495] return[496,502] !/~[503,504] !/~[504,505] ([505,506] name[506,511] ||[512,514] num[515,516] ==/!=/===/!==[517,520] name[521,526] )[526,527] ;[527,528] }[529,530] name[531,538] .[538,539] name[539,542] ([542,543] name[543,548] ([548,549] num[549,550] )[550,551] ,[551,552] name[553,562] ([562,563] false[563,568] ,[568,569] num[570,571] )[571,572] ,[572,573] name[574,586] ([586,587] num[587,588] )[588,589] ,[589,590] name[591,603] ([603,604] null[604,608] )[608,609] )[609,610] ;[610,611] end=612
```

## parses: tree

```
Program[0,612] sourceType="module"
  body[0]: FunctionDeclaration[0,92]
    id: Identifier[9,18] name="Predicate"
    body: BlockStatement[21,92]
      body: ExpressionStatement[24,90]
        expression: AssignmentExpression[24,89] operator="="
          left: MemberExpression[24,34]
            object: ThisExpression[24,28]
            property: Identifier[29,34] name="check"
          right: FunctionExpression[37,89]
            params: Identifier[46,51] name="value"
            body: BlockStatement[53,89]
              body: ReturnStatement[55,87]
                argument: UnaryExpression[62,86] prefix operator="!"
                  argument: UnaryExpression[63,86] prefix operator="!"
                    argument: LogicalExpression[65,85] operator="||"
                      left: Identifier[65,70] name="value"
                      right: BinaryExpression[74,85] operator="==="
                        left: Identifier[74,79] name="value"
                        right: Literal[84,85] value=0 raw="0"
  body[1]: VariableDeclaration[93,127] kind="const"
    declarations: VariableDeclarator[99,126]
      id: Identifier[99,108] name="predicate"
      init: NewExpression[111,126]
        callee: Identifier[115,124] name="Predicate"
  body[2]: VariableDeclaration[128,204] kind="const"
    declarations: VariableDeclarator[134,203]
      id: Identifier[134,141] name="touched"
      init: ObjectExpression[144,203]
        properties: Property[146,201] method kind="init"
          key: Identifier[146,153] name="valueOf"
          value: FunctionExpression[153,201]
            body: BlockStatement[156,201]
              body: ThrowStatement[158,199]
                argument: NewExpression[164,198]
                  callee: Identifier[168,173] name="Error"
                  arguments: Literal[174,197] value="unexpected conversion" raw="\"unexpected conversion\""
  body[3]: ExpressionStatement[205,341]
    expression: CallExpression[205,340]
      callee: MemberExpression[205,216]
        object: Identifier[205,212] name="console"
        property: Identifier[213,216] name="log"
      arguments: CallExpression[217,339]
        callee: MemberExpression[217,334]
          object: CallExpression[217,329]
            callee: MemberExpression[217,296]
              object: ArrayExpression[217,292]
                elements[0]: Literal[218,219] value=0 raw="0"
                elements[1]: UnaryExpression[221,223] prefix operator="-"
                  argument: Literal[222,223] value=0 raw="0"
                elements[2]: Literal[225,229] raw="null"
                elements[3]: Identifier[231,240] name="undefined"
                elements[4]: Literal[242,247] value=false raw="false"
                elements[5]: Identifier[249,252] name="NaN"
                elements[6]: Literal[254,256] raw="\"\""
                elements[7]: Literal[258,259] value=1 raw="1"
                elements[8]: Literal[261,265] value="ok" raw="\"ok\""
                elements[9]: Identifier[267,274] name="touched"
                elements[10]: CallExpression[276,291]
                  callee: Identifier[276,282] name="Symbol"
                  arguments: Literal[283,290] value="value" raw="\"value\""
              property: Identifier[293,296] name="map"
            arguments: ArrowFunctionExpression[297,328] expression
              params: Identifier[297,302] name="value"
              body: CallExpression[306,328]
                callee: MemberExpression[306,321]
                  object: Identifier[306,315] name="predicate"
                  property: Identifier[316,321] name="check"
                arguments: Identifier[322,327] name="value"
          property: Identifier[330,334] name="join"
        arguments: Literal[335,338] value="," raw="\",\""
  body[4]: FunctionDeclaration[342,396]
    id: Identifier[351,356] name="plain"
    params: Identifier[357,362] name="value"
    body: BlockStatement[364,396]
      body: ReturnStatement[366,394]
        argument: LogicalExpression[373,393] operator="||"
          left: Identifier[373,378] name="value"
          right: BinaryExpression[382,393] operator="==="
            left: Identifier[382,387] name="value"
            right: Literal[392,393] value=0 raw="0"
  body[5]: FunctionDeclaration[397,464]
    id: Identifier[406,415] name="different"
    params[0]: Identifier[416,420] name="left"
    params[1]: Identifier[422,427] name="right"
    body: BlockStatement[429,464]
      body: ReturnStatement[431,462]
        argument: UnaryExpression[438,461] prefix operator="!"
          argument: UnaryExpression[439,461] prefix operator="!"
            argument: LogicalExpression[441,460] operator="||"
              left: Identifier[441,445] name="left"
              right: BinaryExpression[449,460] operator="==="
                left: Identifier[449,454] name="right"
                right: Literal[459,460] value=0 raw="0"
  body[6]: FunctionDeclaration[465,530]
    id: Identifier[474,486] name="alreadyFirst"
    params: Identifier[487,492] name="value"
    body: BlockStatement[494,530]
      body: ReturnStatement[496,528]
        argument: UnaryExpression[503,527] prefix operator="!"
          argument: UnaryExpression[504,527] prefix operator="!"
            argument: LogicalExpression[506,526] operator="||"
              left: Identifier[506,511] name="value"
              right: BinaryExpression[515,526] operator="==="
                left: Literal[515,516] value=0 raw="0"
                right: Identifier[521,526] name="value"
  body[7]: ExpressionStatement[531,611]
    expression: CallExpression[531,610]
      callee: MemberExpression[531,542]
        object: Identifier[531,538] name="console"
        property: Identifier[539,542] name="log"
      arguments[0]: CallExpression[543,551]
        callee: Identifier[543,548] name="plain"
        arguments: Literal[549,550] value=0 raw="0"
      arguments[1]: CallExpression[553,572]
        callee: Identifier[553,562] name="different"
        arguments[0]: Literal[563,568] value=false raw="false"
        arguments[1]: Literal[570,571] value=1 raw="1"
      arguments[2]: CallExpression[574,589]
        callee: Identifier[574,586] name="alreadyFirst"
        arguments: Literal[587,588] value=0 raw="0"
      arguments[3]: CallExpression[591,609]
        callee: Identifier[591,603] name="alreadyFirst"
        arguments: Literal[604,608] raw="null"
```

## prints {"mode":"beautify"}: code

```
function Predicate() {
  this.check = function (value) {
    return !!(value || value === 0);
  };
}
const predicate = new Predicate();
const touched = {
  valueOf() {
    throw new Error("unexpected conversion");
  },
};
console.log(
  [
    0,
    -0,
    null,
    undefined,
    false,
    NaN,
    "",
    1,
    "ok",
    touched,
    Symbol("value")
  ].map((value) => predicate.check(value))
    .join(",")
);
function plain(value) {
  return value || value === 0;
}
function different(left, right) {
  return !!(left || right === 0);
}
function alreadyFirst(value) {
  return !!(value || 0 === value);
}
console.log(plain(0), different(false, 1), alreadyFirst(0), alreadyFirst(null));
```

## prints {"mode":"minify"}: code

```
function Predicate(){this.check=function(value){return!!(value||value===0)}}const predicate=new Predicate;const touched={valueOf(){throw new Error("unexpected conversion")}};console.log([0,-0,null,undefined,false,NaN,"",1,"ok",touched,Symbol("value")].map(value=>predicate.check(value)).join(","));function plain(value){return value||value===0}function different(left,right){return!!(left||right===0)}function alreadyFirst(value){return!!(value||0===value)}console.log(plain(0),different(false,1),alreadyFirst(0),alreadyFirst(null));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
function Predicate(){this.check=function(value){return!!(value||0===value)}}const predicate=new Predicate,touched={valueOf(){throw Error("unexpected conversion")}};console.log([0,-0,null,void 0,!1,NaN,"",1,"ok",touched,Symbol("value")].map(value=>predicate.check(value)).join(","));function plain(value){return value||value===0}function different(left,right){return!!(left||right===0)}function alreadyFirst(value){return!!(value||0===value)}console.log(plain(0),different(!1,1),alreadyFirst(0),alreadyFirst(null));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false}: code

```
function Predicate(){this.check=function(e){return!!(e||e===0)}}const predicate=new Predicate,touched={valueOf(){throw Error("unexpected conversion")}};console.log([0,-0,null,void 0,!1,NaN,"",1,"ok",touched,Symbol("value")].map(e=>predicate.check(e)).join(","));function plain(e){return e||e===0}function different(e,n){return!!(e||n===0)}function alreadyFirst(e){return!!(e||e===0)}console.log(plain(0),different(!1,1),alreadyFirst(0),alreadyFirst(null));
```

## prints {"mode":"minify","compress":{"comparisons":false},"mangle":false,"module":false}: code

```
function Predicate(){this.check=function(value){return!!(value||value===0)}}const predicate=new Predicate,touched={valueOf(){throw Error("unexpected conversion")}};console.log([0,-0,null,void 0,!1,NaN,"",1,"ok",touched,Symbol("value")].map(value=>predicate.check(value)).join(","));function plain(value){return value||value===0}function different(left,right){return!!(left||right===0)}function alreadyFirst(value){return!!(value||value===0)}console.log(plain(0),different(!1,1),alreadyFirst(0),alreadyFirst(null));
```

## prints {"mode":"minify","compress":{"defaults":false,"comparisons":true},"mangle":false,"module":false}: code

```
function Predicate(){this.check=function(value){return!!(value||0===value)}}const predicate=new Predicate,touched={valueOf(){throw Error("unexpected conversion")}};console.log([0,-0,null,void 0,!1,NaN,"",1,"ok",touched,Symbol("value")].map(value=>predicate.check(value)).join(","));function plain(value){return value||value===0}function different(left,right){return!!(left||right===0)}function alreadyFirst(value){return!!(value||0===value)}console.log(plain(0),different(!1,1),alreadyFirst(0),alreadyFirst(null));
```

## prints {"mode":"copy"}: code

```
function Predicate() {
 this.check = function(value) { return !!(value || value === 0); };
}
const predicate = new Predicate();
const touched = { valueOf() { throw new Error("unexpected conversion"); } };
console.log([0, -0, null, undefined, false, NaN, "", 1, "ok", touched, Symbol("value")].map(value => predicate.check(value)).join(","));
function plain(value) { return value || value === 0; }
function different(left, right) { return !!(left || right === 0); }
function alreadyFirst(value) { return !!(value || 0 === value); }
console.log(plain(0), different(false, 1), alreadyFirst(0), alreadyFirst(null));

```
