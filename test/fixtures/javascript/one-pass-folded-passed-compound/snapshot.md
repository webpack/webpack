## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([14,15] function[15,23] ([24,25] name[25,26] ,[26,27] name[28,29] )[29,30] {[31,32] name[35,36] _=[37,39] name[40,41] ;[41,42] return[45,51] name[52,53] ;[53,54] }[56,57] )[57,58] ([58,59] num[59,60] ,[60,61] num[62,63] )[63,64] ,[64,65] ([67,68] function[68,76] ([77,78] name[78,79] )[79,80] {[81,82] return[85,91] ([92,93] name[93,94] _=[95,97] num[98,99] )[99,100] ;[100,101] }[103,104] )[104,105] ([105,106] num[106,107] )[107,108] ,[108,109] ([111,112] function[112,120] ([121,122] name[122,123] )[123,124] {[125,126] name[129,130] _=[131,133] string[134,137|135,136]="x" ;[137,138] return[141,147] name[148,149] ;[149,150] }[152,153] )[153,154] ([154,155] string[155,158|156,157]="y" )[158,159] ,[159,160] ([162,163] function[163,171] ([172,173] name[173,174] )[174,175] {[176,177] name[180,181] _=[182,184] num[185,186] ;[186,187] return[190,196] name[197,198] ;[198,199] }[201,202] )[202,203] ([203,204] null[204,208] )[208,209] ,[209,210] ([212,213] function[213,221] ([222,223] name[223,224] ,[224,225] name[226,227] )[227,228] {[229,230] name[233,234] _=[235,237] name[238,239] ;[239,240] return[243,249] name[250,251] ;[251,252] }[254,255] )[255,256] ([256,257] num[257,258] )[258,259] )[260,261] ;[261,262] name[264,271] .[271,272] name[272,275] ([275,276] ([278,279] function[279,287] ([288,289] name[289,290] )[290,291] {[292,293] name[296,297] _=[298,300] num[301,302] ;[302,303] return[306,312] name[313,322] [[322,323] num[323,324] ][324,325] ;[325,326] }[328,329] )[329,330] ([330,331] num[331,332] )[332,333] ,[333,334] ([336,337] function[337,345] ([346,347] name[347,348] )[348,349] {[350,351] const[354,359] name[360,364] =[365,366] function[367,375] ([376,377] )[377,378] {[379,380] return[384,390] name[391,392] ;[392,393] }[396,397] ;[397,398] name[401,402] _=[403,405] num[406,407] ;[407,408] return[411,417] name[418,422] ([422,423] )[423,424] +/-[425,426] name[427,428] ;[428,429] }[431,432] )[432,433] ([433,434] num[434,435] )[435,436] ,[436,437] ([439,440] function[440,448] ([449,450] name[450,451] ,[451,452] name[453,454] )[454,455] {[456,457] name[460,461] _=[462,464] name[465,466] ;[466,467] return[470,476] name[477,478] ;[478,479] }[481,482] )[482,483] ([483,484] {[484,485] name[488,495] :[495,496] function[497,505] ([506,507] )[507,508] {[509,510] return[514,520] num[521,522] ;[522,523] }[526,527] }[529,530] ,[530,531] num[532,533] )[533,534] ,[534,535] ([537,538] function[538,546] name[547,548] ([548,549] name[549,550] ,[550,551] name[552,553] )[553,554] {[555,556] name[559,560] _=[561,563] num[564,565] ;[565,566] return[569,575] name[576,577] ?[578,579] name[580,581] ([581,582] num[582,583] ,[583,584] num[585,586] )[586,587] +/-[588,589] name[590,591] :[592,593] name[594,595] ;[595,596] }[598,599] )[599,600] ([600,601] num[601,602] ,[602,603] num[604,605] )[605,606] )[607,608] ;[608,609] function[611,619] name[620,624] ([624,625] name[625,626] )[626,627] {[628,629] for[631,634] ([635,636] var[636,639] name[640,641] =[642,643] num[644,645] ;[645,646] name[647,648] </>/<=/>=[649,650] num[651,652] ;[652,653] name[654,655] ++/--[655,657] )[657,658] name[659,660] _=[661,663] num[664,665] ;[665,666] return[668,674] name[675,676] ;[676,677] }[678,679] name[680,687] .[687,688] name[688,691] ([691,692] name[692,696] ([696,697] num[697,698] )[698,699] )[699,700] ;[700,701] end=702
```

## parses: tree

```
Program[0,702] sourceType="module"
  body[0]: ExpressionStatement[0,262]
    expression: CallExpression[0,261]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: CallExpression[14,64]
        callee: FunctionExpression[15,57]
          params[0]: Identifier[25,26] name="a"
          params[1]: Identifier[28,29] name="b"
          body: BlockStatement[31,57]
            body[0]: ExpressionStatement[35,42]
              expression: AssignmentExpression[35,41] operator="+="
                left: Identifier[35,36] name="a"
                right: Identifier[40,41] name="b"
            body[1]: ReturnStatement[45,54]
              argument: Identifier[52,53] name="a"
        arguments[0]: Literal[59,60] value=1 raw="1"
        arguments[1]: Literal[62,63] value=2 raw="2"
      arguments[1]: CallExpression[67,108]
        callee: FunctionExpression[68,104]
          params: Identifier[78,79] name="a"
          body: BlockStatement[81,104]
            body: ReturnStatement[85,101]
              argument: AssignmentExpression[93,99] operator="+="
                left: Identifier[93,94] name="a"
                right: Literal[98,99] value=2 raw="2"
        arguments: Literal[106,107] value=1 raw="1"
      arguments[2]: CallExpression[111,159]
        callee: FunctionExpression[112,153]
          params: Identifier[122,123] name="a"
          body: BlockStatement[125,153]
            body[0]: ExpressionStatement[129,138]
              expression: AssignmentExpression[129,137] operator="+="
                left: Identifier[129,130] name="a"
                right: Literal[134,137] value="x" raw="\"x\""
            body[1]: ReturnStatement[141,150]
              argument: Identifier[148,149] name="a"
        arguments: Literal[155,158] value="y" raw="\"y\""
      arguments[3]: CallExpression[162,209]
        callee: FunctionExpression[163,202]
          params: Identifier[173,174] name="a"
          body: BlockStatement[176,202]
            body[0]: ExpressionStatement[180,187]
              expression: AssignmentExpression[180,186] operator="-="
                left: Identifier[180,181] name="a"
                right: Literal[185,186] value=1 raw="1"
            body[1]: ReturnStatement[190,199]
              argument: Identifier[197,198] name="a"
        arguments: Literal[204,208] raw="null"
      arguments[4]: CallExpression[212,259]
        callee: FunctionExpression[213,255]
          params[0]: Identifier[223,224] name="a"
          params[1]: Identifier[226,227] name="b"
          body: BlockStatement[229,255]
            body[0]: ExpressionStatement[233,240]
              expression: AssignmentExpression[233,239] operator="*="
                left: Identifier[233,234] name="a"
                right: Identifier[238,239] name="b"
            body[1]: ReturnStatement[243,252]
              argument: Identifier[250,251] name="a"
        arguments: Literal[257,258] value=2 raw="2"
  body[1]: ExpressionStatement[264,609]
    expression: CallExpression[264,608]
      callee: MemberExpression[264,275]
        object: Identifier[264,271] name="console"
        property: Identifier[272,275] name="log"
      arguments[0]: CallExpression[278,333]
        callee: FunctionExpression[279,329]
          params: Identifier[289,290] name="a"
          body: BlockStatement[292,329]
            body[0]: ExpressionStatement[296,303]
              expression: AssignmentExpression[296,302] operator="+="
                left: Identifier[296,297] name="a"
                right: Literal[301,302] value=1 raw="1"
            body[1]: ReturnStatement[306,326]
              argument: MemberExpression[313,325] computed
                object: Identifier[313,322] name="arguments"
                property: Literal[323,324] value=0 raw="0"
        arguments: Literal[331,332] value=1 raw="1"
      arguments[1]: CallExpression[336,436]
        callee: FunctionExpression[337,432]
          params: Identifier[347,348] name="a"
          body: BlockStatement[350,432]
            body[0]: VariableDeclaration[354,398] kind="const"
              declarations: VariableDeclarator[360,397]
                id: Identifier[360,364] name="read"
                init: FunctionExpression[367,397]
                  body: BlockStatement[379,397]
                    body: ReturnStatement[384,393]
                      argument: Identifier[391,392] name="a"
            body[1]: ExpressionStatement[401,408]
              expression: AssignmentExpression[401,407] operator="+="
                left: Identifier[401,402] name="a"
                right: Literal[406,407] value=1 raw="1"
            body[2]: ReturnStatement[411,429]
              argument: BinaryExpression[418,428] operator="+"
                left: CallExpression[418,424]
                  callee: Identifier[418,422] name="read"
                right: Identifier[427,428] name="a"
        arguments: Literal[434,435] value=1 raw="1"
      arguments[2]: CallExpression[439,534]
        callee: FunctionExpression[440,482]
          params[0]: Identifier[450,451] name="a"
          params[1]: Identifier[453,454] name="b"
          body: BlockStatement[456,482]
            body[0]: ExpressionStatement[460,467]
              expression: AssignmentExpression[460,466] operator="+="
                left: Identifier[460,461] name="a"
                right: Identifier[465,466] name="b"
            body[1]: ReturnStatement[470,479]
              argument: Identifier[477,478] name="a"
        arguments[0]: ObjectExpression[484,530]
          properties: Property[488,527] kind="init"
            key: Identifier[488,495] name="valueOf"
            value: FunctionExpression[497,527]
              body: BlockStatement[509,527]
                body: ReturnStatement[514,523]
                  argument: Literal[521,522] value=5 raw="5"
        arguments[1]: Literal[532,533] value=1 raw="1"
      arguments[3]: CallExpression[537,606]
        callee: FunctionExpression[538,599]
          id: Identifier[547,548] name="f"
          params[0]: Identifier[549,550] name="a"
          params[1]: Identifier[552,553] name="n"
          body: BlockStatement[555,599]
            body[0]: ExpressionStatement[559,566]
              expression: AssignmentExpression[559,565] operator="+="
                left: Identifier[559,560] name="a"
                right: Literal[564,565] value=1 raw="1"
            body[1]: ReturnStatement[569,596]
              argument: ConditionalExpression[576,595]
                test: Identifier[576,577] name="n"
                consequent: BinaryExpression[580,591] operator="+"
                  left: CallExpression[580,587]
                    callee: Identifier[580,581] name="f"
                    arguments[0]: Literal[582,583] value=5 raw="5"
                    arguments[1]: Literal[585,586] value=0 raw="0"
                  right: Identifier[590,591] name="a"
                alternate: Identifier[594,595] name="a"
        arguments[0]: Literal[601,602] value=1 raw="1"
        arguments[1]: Literal[604,605] value=1 raw="1"
  body[2]: FunctionDeclaration[611,679]
    id: Identifier[620,624] name="loop"
    params: Identifier[625,626] name="a"
    body: BlockStatement[628,679]
      body[0]: ForStatement[631,666]
        init: VariableDeclaration[636,645] kind="var"
          declarations: VariableDeclarator[640,645]
            id: Identifier[640,641] name="i"
            init: Literal[644,645] value=0 raw="0"
        test: BinaryExpression[647,652] operator="<"
          left: Identifier[647,648] name="i"
          right: Literal[651,652] value=2 raw="2"
        update: UpdateExpression[654,657] operator="++"
          argument: Identifier[654,655] name="i"
        body: ExpressionStatement[659,666]
          expression: AssignmentExpression[659,665] operator="+="
            left: Identifier[659,660] name="a"
            right: Literal[664,665] value=1 raw="1"
      body[1]: ReturnStatement[668,677]
        argument: Identifier[675,676] name="a"
  body[3]: ExpressionStatement[680,701]
    expression: CallExpression[680,700]
      callee: MemberExpression[680,691]
        object: Identifier[680,687] name="console"
        property: Identifier[688,691] name="log"
      arguments: CallExpression[692,699]
        callee: Identifier[692,696] name="loop"
        arguments: Literal[697,698] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function (a, b) {
    a += b;
    return a;
  }(1, 2),
  function (a) {
    return a += 2;
  }(1),
  function (a) {
    a += "x";
    return a;
  }("y"),
  function (a) {
    a -= 1;
    return a;
  }(null),
  function (a, b) {
    a *= b;
    return a;
  }(2)
);

console.log(
  function (a) {
    a += 1;
    return arguments[0];
  }(1),
  function (a) {
    const read = function () {
      return a;
    };
    a += 1;
    return read() + a;
  }(1),
  function (a, b) {
    a += b;
    return a;
  }(
    {
      valueOf: function () {
        return 5;
      },
    },
    1
  ),
  function f(a, n) {
    a += 1;
    return n ? f(5, 0) + a : a;
  }(1, 1)
);

function loop(a) {
  for (var i = 0; i < 2; i++) a += 1;
  return a;
}
console.log(loop(1));
```

## prints {"mode":"minify"}: code

```
console.log(function(a,b){a+=b;return a}(1,2),function(a){return a+=2}(1),function(a){a+="x";return a}("y"),function(a){a-=1;return a}(null),function(a,b){a*=b;return a}(2));console.log(function(a){a+=1;return arguments[0]}(1),function(a){const read=function(){return a};a+=1;return read()+a}(1),function(a,b){a+=b;return a}({valueOf:function(){return 5}},1),function f(a,n){a+=1;return n?f(5,0)+a:a}(1,1));function loop(a){for(var i=0;i<2;i++)a+=1;return a}console.log(loop(1));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(3,3,"yx",-1,function(a,b){return a*=b}(2)),console.log(function(a){return a+=1,arguments[0]}(1),function(a){return a+=1,a+a}(1),function(a){return a+=1}({valueOf:function(){return 5}}),function f(a,n){return a+=1,n?f(5,0)+a:a}(1,1)),console.log(function(a){for(var i=0;i<2;i++)a+=1;return a}(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(3,3,"yx",-1,function(a,b){return a*=b}(2)),console.log(function(a){return a+=1,arguments[0]}(1),function(a){return a+=1,a+a}(1),function(a){return a+=1}({valueOf:function(){return 5}}),function f(a,n){return a+=1,n?f(5,0)+a:a}(1,1));function loop(a){for(var i=0;i<2;i++)a+=1;return a}console.log(loop(1));
```

## prints {"mode":"minify","compress":{"keep_fargs":false},"mangle":false}: code

```
console.log(3,3,"yx",-1,function(a,b){return a*=b}(2)),console.log(function(a){return a+=1,arguments[0]}(1),function(a){return a+=1,a+a}(1),function(a){return a+=1}({valueOf:function(){return 5}}),function f(a,n){return a+=1,n?f(5,0)+a:a}(1,1));function loop(a){for(var i=0;i<2;i++)a+=1;return a}console.log(loop(1));
```

## prints {"mode":"copy"}: code

```
console.log(
	(function (a, b) {
		a += b;
		return a;
	})(1, 2),
	(function (a) {
		return (a += 2);
	})(1),
	(function (a) {
		a += "x";
		return a;
	})("y"),
	(function (a) {
		a -= 1;
		return a;
	})(null),
	(function (a, b) {
		a *= b;
		return a;
	})(2)
);

console.log(
	(function (a) {
		a += 1;
		return arguments[0];
	})(1),
	(function (a) {
		const read = function () {
			return a;
		};
		a += 1;
		return read() + a;
	})(1),
	(function (a, b) {
		a += b;
		return a;
	})({
		valueOf: function () {
			return 5;
		}
	}, 1),
	(function f(a, n) {
		a += 1;
		return n ? f(5, 0) + a : a;
	})(1, 1)
);

function loop(a) {
	for (var i = 0; i < 2; i++) a += 1;
	return a;
}
console.log(loop(1));

```
