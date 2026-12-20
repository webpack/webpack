## tokenizes: tokens

```
([0,1] ([1,2] name[2,3] )[3,4] =>[5,7] ([8,9] name[9,10] )[10,11] =>[12,14] ([15,16] name[16,17] )[17,18] =>[19,21] {[22,23] return[26,32] num[33,34] ;[34,35] }[36,37] )[37,38] ([38,39] name[39,40] )[40,41] ;[41,42] function[44,52] name[53,54] ([54,55] name[58,59] =[60,61] ([62,63] name[63,71] )[71,72] =>[73,75] ([76,77] name[77,85] )[85,86] =>[87,89] ([90,91] name[91,99] )[99,100] =>[101,103] {[104,105] return[110,116] num[117,118] ;[118,119] }[122,123] )[124,125] {[126,127] }[127,128] ([130,131] ([134,135] name[135,155] )[155,156] =>[157,159] ([162,163] name[163,183] )[183,184] =>[185,187] ([190,191] name[191,218] )[218,219] =>[220,222] {[223,224] return[229,235] num[236,237] ;[237,238] }[241,242] )[243,244] ([244,245] name[245,246] )[246,247] ;[247,248] ([250,251] ([254,255] name[255,256] )[256,257] =>[258,260] ([261,262] name[262,263] )[263,264] =>[265,267] ([268,269] name[269,270] )[270,271] =>[272,274] name[279,280] +/-[281,282] name[283,303] ([303,304] name[304,305] )[305,306] +/-[307,308] name[309,329] ([329,330] name[330,331] +/-[332,333] name[334,335] )[335,336] )[337,338] ([338,339] name[339,340] ,[340,341] name[342,362] ,[362,363] name[364,384] )[384,385] ;[385,386] ([388,389] ([392,393] name[393,401] )[401,402] =>[403,405] ([406,407] name[407,415] )[415,416] =>[417,419] ([420,421] name[421,429] )[429,430] =>[431,433] name[438,439] +/-[440,441] name[442,462] ([462,463] name[463,464] )[464,465] +/-[466,467] name[468,488] ([488,489] name[489,490] +/-[491,492] name[493,494] )[494,495] )[496,497] ([497,498] name[498,501] )[501,502] ;[502,503] ([505,506] ([509,510] name[510,530] )[530,531] =>[532,534] ([537,538] name[538,558] )[558,559] =>[560,562] ([565,566] name[566,593] )[593,594] =>[595,597] name[602,603] +/-[604,605] name[606,626] ([626,627] name[627,628] )[628,629] +/-[630,631] name[632,652] ([652,653] name[653,654] +/-[655,656] name[657,658] )[658,659] )[660,661] ([661,662] name[662,663] )[663,664] ;[664,665] end=665
```

## parses: tree

```
Program[0,665] sourceType="module"
  body[0]: ExpressionStatement[0,42]
    expression: CallExpression[0,41]
      callee: ArrowFunctionExpression[1,37] expression
        params: Identifier[2,3] name="b"
        body: ArrowFunctionExpression[8,37] expression
          params: Identifier[9,10] name="c"
          body: ArrowFunctionExpression[15,37]
            params: Identifier[16,17] name="d"
            body: BlockStatement[22,37]
              body: ReturnStatement[26,35]
                argument: Literal[33,34] value=3 raw="3"
      arguments: Identifier[39,40] name="x"
  body[1]: FunctionDeclaration[44,128]
    id: Identifier[53,54] name="f"
    params: AssignmentPattern[58,123]
      left: Identifier[58,59] name="a"
      right: ArrowFunctionExpression[62,123] expression
        params: Identifier[63,71] name="fooLorem"
        body: ArrowFunctionExpression[76,123] expression
          params: Identifier[77,85] name="bazIpsum"
          body: ArrowFunctionExpression[90,123]
            params: Identifier[91,99] name="barLorem"
            body: BlockStatement[104,123]
              body: ReturnStatement[110,119]
                argument: Literal[117,118] value=3 raw="3"
    body: BlockStatement[126,128]
  body[2]: ExpressionStatement[130,248]
    expression: CallExpression[130,247]
      callee: ArrowFunctionExpression[134,242] expression
        params: Identifier[135,155] name="fooLoremIpsumFactory"
        body: ArrowFunctionExpression[162,242] expression
          params: Identifier[163,183] name="bazLoremIpsumFactory"
          body: ArrowFunctionExpression[190,242]
            params: Identifier[191,218] name="barLoremIpsumServiceFactory"
            body: BlockStatement[223,242]
              body: ReturnStatement[229,238]
                argument: Literal[236,237] value=3 raw="3"
      arguments: Identifier[245,246] name="x"
  body[3]: ExpressionStatement[250,386]
    expression: CallExpression[250,385]
      callee: ArrowFunctionExpression[254,336] expression
        params: Identifier[255,256] name="b"
        body: ArrowFunctionExpression[261,336] expression
          params: Identifier[262,263] name="c"
          body: ArrowFunctionExpression[268,336] expression
            params: Identifier[269,270] name="d"
            body: BinaryExpression[279,336] operator="-"
              left: BinaryExpression[279,306] operator="+"
                left: Identifier[279,280] name="b"
                right: CallExpression[283,306]
                  callee: Identifier[283,303] name="fooLoremIpsumFactory"
                  arguments: Identifier[304,305] name="c"
              right: CallExpression[309,336]
                callee: Identifier[309,329] name="bazLoremIpsumFactory"
                arguments: BinaryExpression[330,335] operator="+"
                  left: Identifier[330,331] name="b"
                  right: Identifier[334,335] name="d"
      arguments[0]: Identifier[339,340] name="x"
      arguments[1]: Identifier[342,362] name="fooLoremIpsumFactory"
      arguments[2]: Identifier[364,384] name="fooLoremIpsumFactory"
  body[4]: ExpressionStatement[388,503]
    expression: CallExpression[388,502]
      callee: ArrowFunctionExpression[392,495] expression
        params: Identifier[393,401] name="fooLorem"
        body: ArrowFunctionExpression[406,495] expression
          params: Identifier[407,415] name="bazIpsum"
          body: ArrowFunctionExpression[420,495] expression
            params: Identifier[421,429] name="barLorem"
            body: BinaryExpression[438,495] operator="-"
              left: BinaryExpression[438,465] operator="+"
                left: Identifier[438,439] name="b"
                right: CallExpression[442,465]
                  callee: Identifier[442,462] name="fooLoremIpsumFactory"
                  arguments: Identifier[463,464] name="c"
              right: CallExpression[468,495]
                callee: Identifier[468,488] name="bazLoremIpsumFactory"
                arguments: BinaryExpression[489,494] operator="+"
                  left: Identifier[489,490] name="b"
                  right: Identifier[493,494] name="d"
      arguments: Identifier[498,501] name="boo"
  body[5]: ExpressionStatement[505,665]
    expression: CallExpression[505,664]
      callee: ArrowFunctionExpression[509,659] expression
        params: Identifier[510,530] name="fooLoremIpsumFactory"
        body: ArrowFunctionExpression[537,659] expression
          params: Identifier[538,558] name="bazLoremIpsumFactory"
          body: ArrowFunctionExpression[565,659] expression
            params: Identifier[566,593] name="barLoremIpsumServiceFactory"
            body: BinaryExpression[602,659] operator="-"
              left: BinaryExpression[602,629] operator="+"
                left: Identifier[602,603] name="b"
                right: CallExpression[606,629]
                  callee: Identifier[606,626] name="fooLoremIpsumFactory"
                  arguments: Identifier[627,628] name="c"
              right: CallExpression[632,659]
                callee: Identifier[632,652] name="bazLoremIpsumFactory"
                arguments: BinaryExpression[653,658] operator="+"
                  left: Identifier[653,654] name="b"
                  right: Identifier[657,658] name="d"
      arguments: Identifier[662,663] name="x"
```

## prints {"mode":"beautify"}: code

```
((b) => (c) => (d) => 3)(x);

function f(a = (fooLorem) => (bazIpsum) => (barLorem) => 3) {}

(
  (fooLoremIpsumFactory) => (bazLoremIpsumFactory) => (
    barLoremIpsumServiceFactory
  ) => 3
)(x);

(
  (b) => (c) => (d) => b + fooLoremIpsumFactory(c) - bazLoremIpsumFactory(b + d)
)(x, fooLoremIpsumFactory, fooLoremIpsumFactory);

(
  (fooLorem) => (bazIpsum) => (barLorem) => b + fooLoremIpsumFactory(c) -
    bazLoremIpsumFactory(b + d)
)(boo);

(
  (fooLoremIpsumFactory) => (bazLoremIpsumFactory) => (
    barLoremIpsumServiceFactory
  ) => b + fooLoremIpsumFactory(c) - bazLoremIpsumFactory(b + d)
)(x);
```

## prints {"mode":"minify"}: code

```
(b=>c=>d=>3)(x);function f(a=fooLorem=>bazIpsum=>barLorem=>3){}(fooLoremIpsumFactory=>bazLoremIpsumFactory=>barLoremIpsumServiceFactory=>3)(x);(b=>c=>d=>b+fooLoremIpsumFactory(c)-bazLoremIpsumFactory(b+d))(x,fooLoremIpsumFactory,fooLoremIpsumFactory);(fooLorem=>bazIpsum=>barLorem=>b+fooLoremIpsumFactory(c)-bazLoremIpsumFactory(b+d))(boo);(fooLoremIpsumFactory=>bazLoremIpsumFactory=>barLoremIpsumServiceFactory=>b+fooLoremIpsumFactory(c)-bazLoremIpsumFactory(b+d))(x);
```

## prints {"mode":"copy"}: code

```
((b) => (c) => (d) => {
  return 3;
})(x);

function f(
  a = (fooLorem) => (bazIpsum) => (barLorem) => {
    return 3;
  }
) {}

(
  (fooLoremIpsumFactory) =>
  (bazLoremIpsumFactory) =>
  (barLoremIpsumServiceFactory) => {
    return 3;
  }
)(x);

(
  (b) => (c) => (d) =>
    b + fooLoremIpsumFactory(c) - bazLoremIpsumFactory(b + d)
)(x, fooLoremIpsumFactory, fooLoremIpsumFactory);

(
  (fooLorem) => (bazIpsum) => (barLorem) =>
    b + fooLoremIpsumFactory(c) - bazLoremIpsumFactory(b + d)
)(boo);

(
  (fooLoremIpsumFactory) =>
  (bazLoremIpsumFactory) =>
  (barLoremIpsumServiceFactory) =>
    b + fooLoremIpsumFactory(c) - bazLoremIpsumFactory(b + d)
)(x);
```
