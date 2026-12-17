## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,18] )[18,19] {[20,21] class[23,28] name[29,40] {[41,42] name[45,49] ([49,50] )[50,51] {[52,53] return[57,63] name[64,65] ;[65,66] }[69,70] }[72,73] {[75,76] name[79,82] name[83,84] =[85,86] num[87,88] ;[88,89] name[92,99] .[99,100] name[100,103] ([103,104] name[104,105] )[105,106] ;[106,107] return[110,116] new[117,120] name[121,132] ([132,133] )[133,134] .[134,135] name[135,139] ([139,140] )[140,141] ;[141,142] }[144,145] }[146,147] name[148,155] .[155,156] name[156,159] ([159,160] name[160,167] ([167,168] num[168,169] )[169,170] )[170,171] ;[171,172] function[173,181] name[182,189] ([189,190] name[190,191] )[191,192] {[193,194] class[196,201] name[202,213] {[214,215] name[218,222] ([222,223] )[223,224] {[225,226] return[230,236] name[237,238] ;[238,239] }[242,243] }[245,246] try[248,251] {[252,253] throw[256,261] num[262,263] ;[263,264] }[266,267] catch[268,273] ([274,275] name[275,276] )[276,277] {[278,279] return[282,288] new[289,292] name[293,304] ([304,305] )[305,306] .[306,307] name[307,311] ([311,312] )[312,313] ;[313,314] }[316,317] }[318,319] name[320,327] .[327,328] name[328,331] ([331,332] name[332,339] ([339,340] num[340,341] )[341,342] )[342,343] ;[343,344] function[345,353] name[354,360] ([360,361] name[361,362] )[362,363] {[364,365] class[367,372] name[373,383] {[384,385] name[388,392] ([392,393] )[393,394] {[395,396] return[400,406] name[407,408] ;[408,409] }[412,413] }[415,416] switch[418,424] ([425,426] name[426,427] )[427,428] {[429,430] case[433,437] num[438,439] :[439,440] const[444,449] [[450,451] name[451,452] ][452,453] =[454,455] [[456,457] num[457,458] ][458,459] ;[459,460] return[464,470] new[471,474] name[475,485] ([485,486] )[486,487] .[487,488] name[488,492] ([492,493] )[493,494] +/-[495,496] name[497,498] ;[498,499] }[501,502] }[503,504] name[505,512] .[512,513] name[513,516] ([516,517] name[517,523] ([523,524] num[524,525] )[525,526] )[526,527] ;[527,528] function[529,537] name[538,548] ([548,549] name[549,550] )[550,551] {[552,553] class[555,560] name[561,571] {[572,573] name[576,580] ([580,581] )[581,582] {[583,584] return[588,594] name[595,596] ;[596,597] }[600,601] }[603,604] {[606,607] name[610,613] name[614,615] =[616,617] num[618,619] ;[619,620] return[623,629] new[630,633] name[634,644] ([644,645] )[645,646] .[646,647] name[647,651] ([651,652] )[652,653] +/-[654,655] name[656,657] ;[657,658] }[660,661] }[662,663] name[664,671] .[671,672] name[672,675] ([675,676] name[676,686] ([686,687] num[687,688] )[688,689] )[689,690] ;[690,691] end=692
```

## parses: tree

```
Program[0,692] sourceType="module"
  body[0]: FunctionDeclaration[0,147]
    id: Identifier[9,16] name="inBlock"
    params: Identifier[17,18] name="x"
    body: BlockStatement[20,147]
      body[0]: ClassDeclaration[23,73]
        id: Identifier[29,40] name="BlockReader"
        body: ClassBody[41,73]
          body: MethodDefinition[45,70] kind="method"
            key: Identifier[45,49] name="read"
            value: FunctionExpression[49,70]
              body: BlockStatement[52,70]
                body: ReturnStatement[57,66]
                  argument: Identifier[64,65] name="x"
      body[1]: BlockStatement[75,145]
        body[0]: VariableDeclaration[79,89] kind="let"
          declarations: VariableDeclarator[83,88]
            id: Identifier[83,84] name="x"
            init: Literal[87,88] value=2 raw="2"
        body[1]: ExpressionStatement[92,107]
          expression: CallExpression[92,106]
            callee: MemberExpression[92,103]
              object: Identifier[92,99] name="console"
              property: Identifier[100,103] name="log"
            arguments: Identifier[104,105] name="x"
        body[2]: ReturnStatement[110,142]
          argument: CallExpression[117,141]
            callee: MemberExpression[117,139]
              object: NewExpression[117,134]
                callee: Identifier[121,132] name="BlockReader"
              property: Identifier[135,139] name="read"
  body[1]: ExpressionStatement[148,172]
    expression: CallExpression[148,171]
      callee: MemberExpression[148,159]
        object: Identifier[148,155] name="console"
        property: Identifier[156,159] name="log"
      arguments: CallExpression[160,170]
        callee: Identifier[160,167] name="inBlock"
        arguments: Literal[168,169] value=1 raw="1"
  body[2]: FunctionDeclaration[173,319]
    id: Identifier[182,189] name="inCatch"
    params: Identifier[190,191] name="x"
    body: BlockStatement[193,319]
      body[0]: ClassDeclaration[196,246]
        id: Identifier[202,213] name="CatchReader"
        body: ClassBody[214,246]
          body: MethodDefinition[218,243] kind="method"
            key: Identifier[218,222] name="read"
            value: FunctionExpression[222,243]
              body: BlockStatement[225,243]
                body: ReturnStatement[230,239]
                  argument: Identifier[237,238] name="x"
      body[1]: TryStatement[248,317]
        block: BlockStatement[252,267]
          body: ThrowStatement[256,264]
            argument: Literal[262,263] value=2 raw="2"
        handler: CatchClause[268,317]
          param: Identifier[275,276] name="x"
          body: BlockStatement[278,317]
            body: ReturnStatement[282,314]
              argument: CallExpression[289,313]
                callee: MemberExpression[289,311]
                  object: NewExpression[289,306]
                    callee: Identifier[293,304] name="CatchReader"
                  property: Identifier[307,311] name="read"
  body[3]: ExpressionStatement[320,344]
    expression: CallExpression[320,343]
      callee: MemberExpression[320,331]
        object: Identifier[320,327] name="console"
        property: Identifier[328,331] name="log"
      arguments: CallExpression[332,342]
        callee: Identifier[332,339] name="inCatch"
        arguments: Literal[340,341] value=1 raw="1"
  body[4]: FunctionDeclaration[345,504]
    id: Identifier[354,360] name="inCase"
    params: Identifier[361,362] name="x"
    body: BlockStatement[364,504]
      body[0]: ClassDeclaration[367,416]
        id: Identifier[373,383] name="CaseReader"
        body: ClassBody[384,416]
          body: MethodDefinition[388,413] kind="method"
            key: Identifier[388,392] name="read"
            value: FunctionExpression[392,413]
              body: BlockStatement[395,413]
                body: ReturnStatement[400,409]
                  argument: Identifier[407,408] name="x"
      body[1]: SwitchStatement[418,502]
        discriminant: Identifier[426,427] name="x"
        cases: SwitchCase[433,499]
          test: Literal[438,439] value=1 raw="1"
          consequent[0]: VariableDeclaration[444,460] kind="const"
            declarations: VariableDeclarator[450,459]
              id: ArrayPattern[450,453]
                elements: Identifier[451,452] name="x"
              init: ArrayExpression[456,459]
                elements: Literal[457,458] value=7 raw="7"
          consequent[1]: ReturnStatement[464,499]
            argument: BinaryExpression[471,498] operator="+"
              left: CallExpression[471,494]
                callee: MemberExpression[471,492]
                  object: NewExpression[471,487]
                    callee: Identifier[475,485] name="CaseReader"
                  property: Identifier[488,492] name="read"
              right: Identifier[497,498] name="x"
  body[5]: ExpressionStatement[505,528]
    expression: CallExpression[505,527]
      callee: MemberExpression[505,516]
        object: Identifier[505,512] name="console"
        property: Identifier[513,516] name="log"
      arguments: CallExpression[517,526]
        callee: Identifier[517,523] name="inCase"
        arguments: Literal[524,525] value=1 raw="1"
  body[6]: FunctionDeclaration[529,663]
    id: Identifier[538,548] name="unshadowed"
    params: Identifier[549,550] name="x"
    body: BlockStatement[552,663]
      body[0]: ClassDeclaration[555,604]
        id: Identifier[561,571] name="FreeReader"
        body: ClassBody[572,604]
          body: MethodDefinition[576,601] kind="method"
            key: Identifier[576,580] name="read"
            value: FunctionExpression[580,601]
              body: BlockStatement[583,601]
                body: ReturnStatement[588,597]
                  argument: Identifier[595,596] name="x"
      body[1]: BlockStatement[606,661]
        body[0]: VariableDeclaration[610,620] kind="let"
          declarations: VariableDeclarator[614,619]
            id: Identifier[614,615] name="y"
            init: Literal[618,619] value=2 raw="2"
        body[1]: ReturnStatement[623,658]
          argument: BinaryExpression[630,657] operator="+"
            left: CallExpression[630,653]
              callee: MemberExpression[630,651]
                object: NewExpression[630,646]
                  callee: Identifier[634,644] name="FreeReader"
                property: Identifier[647,651] name="read"
            right: Identifier[656,657] name="y"
  body[7]: ExpressionStatement[664,691]
    expression: CallExpression[664,690]
      callee: MemberExpression[664,675]
        object: Identifier[664,671] name="console"
        property: Identifier[672,675] name="log"
      arguments: CallExpression[676,689]
        callee: Identifier[676,686] name="unshadowed"
        arguments: Literal[687,688] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function inBlock(x) {
  class BlockReader {
    read() {
      return x;
    }
  }
  {
    let x = 2;
    console.log(x);
    return (new BlockReader()).read();
  }
}
console.log(inBlock(1));
function inCatch(x) {
  class CatchReader {
    read() {
      return x;
    }
  }
  try {
    throw 2;
  } catch (x) {
    return (new CatchReader()).read();
  }
}
console.log(inCatch(1));
function inCase(x) {
  class CaseReader {
    read() {
      return x;
    }
  }
  switch (x) {
    case 1:
    const [x] = [7];
    return (new CaseReader()).read() + x;
  }
}
console.log(inCase(1));
function unshadowed(x) {
  class FreeReader {
    read() {
      return x;
    }
  }
  {
    let y = 2;
    return (new FreeReader()).read() + y;
  }
}
console.log(unshadowed(1));
```

## prints {"mode":"minify"}: code

```
function inBlock(x){class BlockReader{read(){return x}}{let x=2;console.log(x);return(new BlockReader).read()}}console.log(inBlock(1));function inCatch(x){class CatchReader{read(){return x}}try{throw 2}catch(x){return(new CatchReader).read()}}console.log(inCatch(1));function inCase(x){class CaseReader{read(){return x}}switch(x){case 1:const[x]=[7];return(new CaseReader).read()+x}}console.log(inCase(1));function unshadowed(x){class FreeReader{read(){return x}}{let y=2;return(new FreeReader).read()+y}}console.log(unshadowed(1));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(){class BlockReader{read(){return 1}}console.log(2);return(new BlockReader).read()}()),console.log(function(){class CatchReader{read(){return 1}}try{throw 2}catch(x){return(new CatchReader).read()}}()),console.log(function(){class CaseReader{read(){return 1}}{let[x]=[7];return(new CaseReader).read()+x}}()),console.log(function(){return(new class{read(){return 1}}).read()+2}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function inBlock(x){class BlockReader{read(){return x}}console.log(2);return(new BlockReader).read()}console.log(inBlock(1));function inCatch(x){class CatchReader{read(){return x}}try{throw 2}catch(x){return(new CatchReader).read()}}console.log(inCatch(1));function inCase(x){class CaseReader{read(){return x}}switch(x){case 1:let[x]=[7];return(new CaseReader).read()+x}}console.log(inCase(1));function unshadowed(x){return(new class{read(){return x}}).read()+2}console.log(unshadowed(1));
```

## prints {"mode":"copy"}: code

```
function inBlock(x) {
	class BlockReader {
		read() {
			return x;
		}
	}
	{
		let x = 2;
		console.log(x);
		return new BlockReader().read();
	}
}
console.log(inBlock(1));
function inCatch(x) {
	class CatchReader {
		read() {
			return x;
		}
	}
	try {
		throw 2;
	} catch (x) {
		return new CatchReader().read();
	}
}
console.log(inCatch(1));
function inCase(x) {
	class CaseReader {
		read() {
			return x;
		}
	}
	switch (x) {
		case 1:
			const [x] = [7];
			return new CaseReader().read() + x;
	}
}
console.log(inCase(1));
function unshadowed(x) {
	class FreeReader {
		read() {
			return x;
		}
	}
	{
		let y = 2;
		return new FreeReader().read() + y;
	}
}
console.log(unshadowed(1));

```
