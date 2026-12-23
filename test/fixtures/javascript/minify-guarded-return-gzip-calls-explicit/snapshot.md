## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] if[28,30] ([31,32] num[32,33] ==/!=/===/!==[34,36] name[37,38] )[38,39] return[40,46] name[47,50] ([50,51] )[51,52] ;[52,53] if[66,68] ([69,70] num[70,71] ==/!=/===/!==[72,74] name[75,76] )[76,77] return[78,84] name[85,88] ([88,89] )[89,90] ;[90,91] if[104,106] ([107,108] num[108,109] ==/!=/===/!==[110,112] name[113,114] )[114,115] return[116,122] name[123,126] ([126,127] )[127,128] ;[128,129] name[142,146] ([146,147] name[147,148] )[148,149] ;[149,150] }[159,160] function[170,178] name[179,180] ([180,181] name[181,182] )[182,183] {[184,185] if[198,200] ([201,202] name[202,203] ([203,204] name[204,205] )[205,206] )[206,207] return[208,214] name[215,218] ([218,219] )[219,220] ;[220,221] if[234,236] ([237,238] name[238,239] ([239,240] name[240,241] )[241,242] )[242,243] return[244,250] name[251,254] ([254,255] )[255,256] ;[256,257] if[270,272] ([273,274] name[274,275] ([275,276] name[276,277] )[277,278] )[278,279] return[280,286] name[287,290] ([290,291] )[291,292] ;[292,293] name[306,310] ([310,311] name[311,312] )[312,313] ;[313,314] }[323,324] function[334,342] name[343,344] ([344,345] name[345,346] )[346,347] {[348,349] if[362,364] ([365,366] name[366,367] ([367,368] name[368,369] )[369,370] )[370,371] return[372,378] name[379,382] ([382,383] )[383,384] ;[384,385] else[398,402] if[403,405] ([406,407] name[407,408] ([408,409] name[409,410] )[410,411] )[411,412] return[413,419] name[420,423] ([423,424] )[424,425] ;[425,426] else[439,443] if[444,446] ([447,448] name[448,449] ([449,450] name[450,451] )[451,452] )[452,453] return[454,460] name[461,464] ([464,465] )[465,466] ;[466,467] else[480,484] name[485,489] ([489,490] name[490,491] )[491,492] ;[492,493] }[502,503] function[513,521] name[522,523] ([523,524] name[524,525] )[525,526] {[527,528] if[541,543] ([544,545] name[545,546] ([546,547] name[547,548] )[548,549] )[549,550] return[551,557] name[558,561] ([561,562] )[562,563] ;[563,564] else[577,581] if[582,584] ([585,586] name[586,587] ([587,588] name[588,589] )[589,590] )[590,591] return[592,598] name[599,602] ([602,603] )[603,604] ;[604,605] else[618,622] if[623,625] ([626,627] name[627,628] ([628,629] name[629,630] )[630,631] )[631,632] return[633,639] name[640,643] ([643,644] )[644,645] ;[645,646] name[659,663] ([663,664] name[664,665] )[665,666] ;[666,667] }[676,677] end=678
```

## parses: tree

```
Program[0,678] sourceType="module"
  body[0]: FunctionDeclaration[0,160]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="e"
    body: BlockStatement[14,160]
      body[0]: IfStatement[28,53]
        test: BinaryExpression[32,38] operator="=="
          left: Literal[32,33] value=2 raw="2"
          right: Identifier[37,38] name="e"
        consequent: ReturnStatement[40,53]
          argument: CallExpression[47,52]
            callee: Identifier[47,50] name="foo"
      body[1]: IfStatement[66,91]
        test: BinaryExpression[70,76] operator="=="
          left: Literal[70,71] value=3 raw="3"
          right: Identifier[75,76] name="e"
        consequent: ReturnStatement[78,91]
          argument: CallExpression[85,90]
            callee: Identifier[85,88] name="bar"
      body[2]: IfStatement[104,129]
        test: BinaryExpression[108,114] operator="=="
          left: Literal[108,109] value=4 raw="4"
          right: Identifier[113,114] name="e"
        consequent: ReturnStatement[116,129]
          argument: CallExpression[123,128]
            callee: Identifier[123,126] name="baz"
      body[3]: ExpressionStatement[142,150]
        expression: CallExpression[142,149]
          callee: Identifier[142,146] name="fail"
          arguments: Identifier[147,148] name="e"
  body[1]: FunctionDeclaration[170,324]
    id: Identifier[179,180] name="g"
    params: Identifier[181,182] name="e"
    body: BlockStatement[184,324]
      body[0]: IfStatement[198,221]
        test: CallExpression[202,206]
          callee: Identifier[202,203] name="a"
          arguments: Identifier[204,205] name="e"
        consequent: ReturnStatement[208,221]
          argument: CallExpression[215,220]
            callee: Identifier[215,218] name="foo"
      body[1]: IfStatement[234,257]
        test: CallExpression[238,242]
          callee: Identifier[238,239] name="b"
          arguments: Identifier[240,241] name="e"
        consequent: ReturnStatement[244,257]
          argument: CallExpression[251,256]
            callee: Identifier[251,254] name="bar"
      body[2]: IfStatement[270,293]
        test: CallExpression[274,278]
          callee: Identifier[274,275] name="c"
          arguments: Identifier[276,277] name="e"
        consequent: ReturnStatement[280,293]
          argument: CallExpression[287,292]
            callee: Identifier[287,290] name="baz"
      body[3]: ExpressionStatement[306,314]
        expression: CallExpression[306,313]
          callee: Identifier[306,310] name="fail"
          arguments: Identifier[311,312] name="e"
  body[2]: FunctionDeclaration[334,503]
    id: Identifier[343,344] name="h"
    params: Identifier[345,346] name="e"
    body: BlockStatement[348,503]
      body: IfStatement[362,493]
        test: CallExpression[366,370]
          callee: Identifier[366,367] name="a"
          arguments: Identifier[368,369] name="e"
        consequent: ReturnStatement[372,385]
          argument: CallExpression[379,384]
            callee: Identifier[379,382] name="foo"
        alternate: IfStatement[403,493]
          test: CallExpression[407,411]
            callee: Identifier[407,408] name="b"
            arguments: Identifier[409,410] name="e"
          consequent: ReturnStatement[413,426]
            argument: CallExpression[420,425]
              callee: Identifier[420,423] name="bar"
          alternate: IfStatement[444,493]
            test: CallExpression[448,452]
              callee: Identifier[448,449] name="c"
              arguments: Identifier[450,451] name="e"
            consequent: ReturnStatement[454,467]
              argument: CallExpression[461,466]
                callee: Identifier[461,464] name="baz"
            alternate: ExpressionStatement[485,493]
              expression: CallExpression[485,492]
                callee: Identifier[485,489] name="fail"
                arguments: Identifier[490,491] name="e"
  body[3]: FunctionDeclaration[513,677]
    id: Identifier[522,523] name="i"
    params: Identifier[524,525] name="e"
    body: BlockStatement[527,677]
      body[0]: IfStatement[541,646]
        test: CallExpression[545,549]
          callee: Identifier[545,546] name="a"
          arguments: Identifier[547,548] name="e"
        consequent: ReturnStatement[551,564]
          argument: CallExpression[558,563]
            callee: Identifier[558,561] name="foo"
        alternate: IfStatement[582,646]
          test: CallExpression[586,590]
            callee: Identifier[586,587] name="b"
            arguments: Identifier[588,589] name="e"
          consequent: ReturnStatement[592,605]
            argument: CallExpression[599,604]
              callee: Identifier[599,602] name="bar"
          alternate: IfStatement[623,646]
            test: CallExpression[627,631]
              callee: Identifier[627,628] name="c"
              arguments: Identifier[629,630] name="e"
            consequent: ReturnStatement[633,646]
              argument: CallExpression[640,645]
                callee: Identifier[640,643] name="baz"
      body[1]: ExpressionStatement[659,667]
        expression: CallExpression[659,666]
          callee: Identifier[659,663] name="fail"
          arguments: Identifier[664,665] name="e"
```

## prints {"mode":"beautify"}: code

```
function f(e) {
  if (2 == e) return foo();
  if (3 == e) return bar();
  if (4 == e) return baz();
  fail(e);
}

function g(e) {
  if (a(e)) return foo();
  if (b(e)) return bar();
  if (c(e)) return baz();
  fail(e);
}

function h(e) {
  if (a(e)) return foo(); else if (b(e)) return bar(); else if (
    c(e)
  ) return baz(); else fail(e);
}

function i(e) {
  if (a(e)) return foo(); else if (b(e)) return bar(); else if (
    c(e)
  ) return baz();
  fail(e);
}
```

## prints {"mode":"minify"}: code

```
function f(e){if(2==e)return foo();if(3==e)return bar();if(4==e)return baz();fail(e)}function g(e){if(a(e))return foo();if(b(e))return bar();if(c(e))return baz();fail(e)}function h(e){if(a(e))return foo();else if(b(e))return bar();else if(c(e))return baz();else fail(e)}function i(e){if(a(e))return foo();else if(b(e))return bar();else if(c(e))return baz();fail(e)}
```

## prints {"compress":{"defaults":false,"conditionals":true,"if_return":true,"sequences":true,"side_effects":true},"mangle":false,"mode":"minify"}: code

```
function f(e){if(e==2)return foo();if(e==3)return bar();if(e==4)return baz();fail(e)}function g(e){if(a(e))return foo();if(b(e))return bar();if(c(e))return baz();fail(e)}function h(e){if(a(e))return foo();if(b(e))return bar();if(c(e))return baz();fail(e)}function i(e){if(a(e))return foo();if(b(e))return bar();if(c(e))return baz();fail(e)}
```

## prints {"mode":"copy"}: code

```
function f(e) {
            if (2 == e) return foo();
            if (3 == e) return bar();
            if (4 == e) return baz();
            fail(e);
        }

        function g(e) {
            if (a(e)) return foo();
            if (b(e)) return bar();
            if (c(e)) return baz();
            fail(e);
        }

        function h(e) {
            if (a(e)) return foo();
            else if (b(e)) return bar();
            else if (c(e)) return baz();
            else fail(e);
        }

        function i(e) {
            if (a(e)) return foo();
            else if (b(e)) return bar();
            else if (c(e)) return baz();
            fail(e);
        }

```
