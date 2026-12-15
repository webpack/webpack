## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,30] ([30,31] name[31,35] ,[35,36] name[37,41] ,[41,42] name[43,51] )[51,52] {[53,54] name[57,62] ([62,63] name[63,67] )[67,68] ;[68,69] if[72,74] ([75,76] name[76,80] </>/<=/>=[81,83] num[84,85] )[85,86] {[87,88] return[92,98] name[99,105] ([105,106] name[106,110] )[110,111] ;[111,112] }[115,116] if[119,121] ([122,123] name[123,127] ==/!=/===/!==[128,131] name[132,141] )[141,142] {[143,144] return[148,154] typeof[155,161] name[162,170] ==/!=/===/!==[171,174] string[175,183|176,182]="string" ?[184,185] name[186,192] ([192,193] name[193,197] )[197,198] .[198,199] name[199,203] ([203,204] name[204,208] ,[208,209] name[210,218] )[218,219] :[220,221] name[222,228] ([228,229] name[229,233] )[233,234] .[234,235] name[235,239] ([239,240] name[240,244] )[244,245] ;[245,246] }[249,250] return[253,259] name[260,266] ([266,267] name[267,271] )[271,272] ;[272,273] }[275,276] name[278,284] .[284,285] name[285,290] =[291,292] function[293,301] ([302,303] name[303,307] ,[307,308] name[309,313] ,[313,314] name[315,323] )[323,324] {[325,326] return[329,335] name[336,341] ([341,342] name[342,346] ,[346,347] name[348,352] ,[352,353] name[354,362] )[362,363] ;[363,364] }[366,367] ;[367,368] function[371,379] name[380,389] ([389,390] name[390,395] )[395,396] {[397,398] return[401,407] this[408,412] .[412,413] name[413,417] +/-[418,419] name[420,425] ;[425,426] }[428,429] name[431,437] .[437,438] name[438,447] =[448,449] function[450,458] ([459,460] name[460,465] )[465,466] {[467,468] return[471,477] name[478,487] ([487,488] name[488,493] )[493,494] ;[494,495] }[497,498] ;[498,499] function[502,510] name[511,525] ([525,526] name[526,531] )[531,532] {[533,534] if[537,539] ([540,541] name[541,546] )[546,547] throw[548,553] new[554,557] name[558,563] ([563,564] name[564,573] .[573,574] name[574,580] )[580,581] ;[581,582] return[585,591] name[592,597] ;[597,598] }[600,601] name[603,609] .[609,610] name[610,624] =[625,626] function[627,635] ([636,637] name[637,642] )[642,643] {[644,645] return[648,654] name[655,669] ([669,670] name[670,675] )[675,676] ;[676,677] }[679,680] ;[680,681] function[684,692] name[693,698] ([698,699] name[699,704] ,[704,705] name[706,712] )[712,713] {[714,715] if[718,720] ([721,722] name[722,727] )[727,728] throw[729,734] name[735,740] ;[740,741] return[744,750] name[751,757] ;[757,758] }[760,761] name[763,769] .[769,770] name[770,775] =[776,777] function[778,786] ([787,788] name[788,793] ,[793,794] name[795,801] )[801,802] {[803,804] return[807,813] name[814,819] ([819,820] name[820,826] ,[826,827] name[828,833] )[833,834] ;[834,835] }[837,838] ;[838,839] }[840,841] )[841,842] ([842,843] )[843,844] ;[844,845] end=846
```

## parses: tree

```
Program[0,846] sourceType="module"
  body: ExpressionStatement[0,845]
    expression: CallExpression[0,844]
      callee: FunctionExpression[1,841]
        body: BlockStatement[13,841]
          body[0]: FunctionDeclaration[16,276]
            id: Identifier[25,30] name="alloc"
            params[0]: Identifier[31,35] name="size"
            params[1]: Identifier[37,41] name="fill"
            params[2]: Identifier[43,51] name="encoding"
            body: BlockStatement[53,276]
              body[0]: ExpressionStatement[57,69]
                expression: CallExpression[57,68]
                  callee: Identifier[57,62] name="check"
                  arguments: Identifier[63,67] name="size"
              body[1]: IfStatement[72,116]
                test: BinaryExpression[76,85] operator="<="
                  left: Identifier[76,80] name="size"
                  right: Literal[84,85] value=0 raw="0"
                consequent: BlockStatement[87,116]
                  body: ReturnStatement[92,112]
                    argument: CallExpression[99,111]
                      callee: Identifier[99,105] name="create"
                      arguments: Identifier[106,110] name="size"
              body[2]: IfStatement[119,250]
                test: BinaryExpression[123,141] operator="!=="
                  left: Identifier[123,127] name="fill"
                  right: Identifier[132,141] name="undefined"
                consequent: BlockStatement[143,250]
                  body: ReturnStatement[148,246]
                    argument: ConditionalExpression[155,245]
                      test: BinaryExpression[155,183] operator="==="
                        left: UnaryExpression[155,170] prefix operator="typeof"
                          argument: Identifier[162,170] name="encoding"
                        right: Literal[175,183] value="string" raw="\"string\""
                      consequent: CallExpression[186,219]
                        callee: MemberExpression[186,203]
                          object: CallExpression[186,198]
                            callee: Identifier[186,192] name="create"
                            arguments: Identifier[193,197] name="size"
                          property: Identifier[199,203] name="fill"
                        arguments[0]: Identifier[204,208] name="fill"
                        arguments[1]: Identifier[210,218] name="encoding"
                      alternate: CallExpression[222,245]
                        callee: MemberExpression[222,239]
                          object: CallExpression[222,234]
                            callee: Identifier[222,228] name="create"
                            arguments: Identifier[229,233] name="size"
                          property: Identifier[235,239] name="fill"
                        arguments: Identifier[240,244] name="fill"
              body[3]: ReturnStatement[253,273]
                argument: CallExpression[260,272]
                  callee: Identifier[260,266] name="create"
                  arguments: Identifier[267,271] name="size"
          body[1]: ExpressionStatement[278,368]
            expression: AssignmentExpression[278,367] operator="="
              left: MemberExpression[278,290]
                object: Identifier[278,284] name="Buffer"
                property: Identifier[285,290] name="alloc"
              right: FunctionExpression[293,367]
                params[0]: Identifier[303,307] name="size"
                params[1]: Identifier[309,313] name="fill"
                params[2]: Identifier[315,323] name="encoding"
                body: BlockStatement[325,367]
                  body: ReturnStatement[329,364]
                    argument: CallExpression[336,363]
                      callee: Identifier[336,341] name="alloc"
                      arguments[0]: Identifier[342,346] name="size"
                      arguments[1]: Identifier[348,352] name="fill"
                      arguments[2]: Identifier[354,362] name="encoding"
          body[2]: FunctionDeclaration[371,429]
            id: Identifier[380,389] name="readsThis"
            params: Identifier[390,395] name="value"
            body: BlockStatement[397,429]
              body: ReturnStatement[401,426]
                argument: BinaryExpression[408,425] operator="+"
                  left: MemberExpression[408,417]
                    object: ThisExpression[408,412]
                    property: Identifier[413,417] name="base"
                  right: Identifier[420,425] name="value"
          body[3]: ExpressionStatement[431,499]
            expression: AssignmentExpression[431,498] operator="="
              left: MemberExpression[431,447]
                object: Identifier[431,437] name="Buffer"
                property: Identifier[438,447] name="readsThis"
              right: FunctionExpression[450,498]
                params: Identifier[460,465] name="value"
                body: BlockStatement[467,498]
                  body: ReturnStatement[471,495]
                    argument: CallExpression[478,494]
                      callee: Identifier[478,487] name="readsThis"
                      arguments: Identifier[488,493] name="value"
          body[4]: FunctionDeclaration[502,601]
            id: Identifier[511,525] name="readsArguments"
            params: Identifier[526,531] name="value"
            body: BlockStatement[533,601]
              body[0]: IfStatement[537,582]
                test: Identifier[541,546] name="value"
                consequent: ThrowStatement[548,582]
                  argument: NewExpression[554,581]
                    callee: Identifier[558,563] name="Error"
                    arguments: MemberExpression[564,580]
                      object: Identifier[564,573] name="arguments"
                      property: Identifier[574,580] name="length"
              body[1]: ReturnStatement[585,598]
                argument: Identifier[592,597] name="value"
          body[5]: ExpressionStatement[603,681]
            expression: AssignmentExpression[603,680] operator="="
              left: MemberExpression[603,624]
                object: Identifier[603,609] name="Buffer"
                property: Identifier[610,624] name="readsArguments"
              right: FunctionExpression[627,680]
                params: Identifier[637,642] name="value"
                body: BlockStatement[644,680]
                  body: ReturnStatement[648,677]
                    argument: CallExpression[655,676]
                      callee: Identifier[655,669] name="readsArguments"
                      arguments: Identifier[670,675] name="value"
          body[6]: FunctionDeclaration[684,761]
            id: Identifier[693,698] name="swaps"
            params[0]: Identifier[699,704] name="first"
            params[1]: Identifier[706,712] name="second"
            body: BlockStatement[714,761]
              body[0]: IfStatement[718,741]
                test: Identifier[722,727] name="first"
                consequent: ThrowStatement[729,741]
                  argument: Identifier[735,740] name="first"
              body[1]: ReturnStatement[744,758]
                argument: Identifier[751,757] name="second"
          body[7]: ExpressionStatement[763,839]
            expression: AssignmentExpression[763,838] operator="="
              left: MemberExpression[763,775]
                object: Identifier[763,769] name="Buffer"
                property: Identifier[770,775] name="swaps"
              right: FunctionExpression[778,838]
                params[0]: Identifier[788,793] name="first"
                params[1]: Identifier[795,801] name="second"
                body: BlockStatement[803,838]
                  body: ReturnStatement[807,835]
                    argument: CallExpression[814,834]
                      callee: Identifier[814,819] name="swaps"
                      arguments[0]: Identifier[820,826] name="second"
                      arguments[1]: Identifier[828,833] name="first"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    function alloc(size, fill, encoding) {
      check(size);
      if (size <= 0) {
        return create(size);
      }
      if (fill !== undefined) {
        return typeof encoding === "string" ? create(size).fill(
          fill,
          encoding
        ) : create(size).fill(fill);
      }
      return create(size);
    }
    Buffer.alloc =
      function(size, fill, encoding) {
        return alloc(size, fill, encoding);
      };
    function readsThis(value) {
      return this.base + value;
    }
    Buffer.readsThis =
      function(value) {
        return readsThis(value);
      };
    function readsArguments(value) {
      if (value) throw new Error(arguments.length);
      return value;
    }
    Buffer.readsArguments =
      function(value) {
        return readsArguments(value);
      };
    function swaps(first, second) {
      if (first) throw first;
      return second;
    }
    Buffer.swaps =
      function(first, second) {
        return swaps(second, first);
      };
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function alloc(size,fill,encoding){check(size);if(size<=0){return create(size)}if(fill!==undefined){return typeof encoding==="string"?create(size).fill(fill,encoding):create(size).fill(fill)}return create(size)}Buffer.alloc=function(size,fill,encoding){return alloc(size,fill,encoding)};function readsThis(value){return this.base+value}Buffer.readsThis=function(value){return readsThis(value)};function readsArguments(value){if(value)throw new Error(arguments.length);return value}Buffer.readsArguments=function(value){return readsArguments(value)};function swaps(first,second){if(first)throw first;return second}Buffer.swaps=function(first,second){return swaps(second,first)}})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function(){Buffer.alloc=function(size,fill,encoding){return check(size),size<=0?create(size):fill!==void 0?"string"==typeof encoding?create(size).fill(fill,encoding):create(size).fill(fill):create(size)},Buffer.readsThis=function(value){return function(value){return this.base+value}(value)};function readsArguments(value){if(value)throw Error(arguments.length);return value}Buffer.readsArguments=function(value){return readsArguments(value)},Buffer.swaps=function(first,second){return function(first,second){if(first)throw first;return second}(second,first)}})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
(function(){Buffer.alloc=function(size,fill,encoding){return check(size),size<=0?create(size):fill!==void 0?`string`==typeof encoding?create(size).fill(fill,encoding):create(size).fill(fill):create(size)},Buffer.readsThis=function(value){return function(value){return this.base+value}(value)};function readsArguments(value){if(value)throw Error(arguments.length);return value}Buffer.readsArguments=function(value){return readsArguments(value)},Buffer.swaps=function(first,second){return function(first,second){if(first)throw first;return second}(second,first)}})();
```

## prints {"mode":"copy"}: code

```
(function () {
	function alloc(size, fill, encoding) {
		check(size);
		if (size <= 0) {
			return create(size);
		}
		if (fill !== undefined) {
			return typeof encoding === "string" ? create(size).fill(fill, encoding) : create(size).fill(fill);
		}
		return create(size);
	}
	Buffer.alloc = function (size, fill, encoding) {
		return alloc(size, fill, encoding);
	};

	function readsThis(value) {
		return this.base + value;
	}
	Buffer.readsThis = function (value) {
		return readsThis(value);
	};

	function readsArguments(value) {
		if (value) throw new Error(arguments.length);
		return value;
	}
	Buffer.readsArguments = function (value) {
		return readsArguments(value);
	};

	function swaps(first, second) {
		if (first) throw first;
		return second;
	}
	Buffer.swaps = function (first, second) {
		return swaps(second, first);
	};
})();

```
