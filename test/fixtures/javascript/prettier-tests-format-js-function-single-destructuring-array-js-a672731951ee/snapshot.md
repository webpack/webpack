## tokenizes: tokens

```
function[0,8] name[9,32] ([32,33] [[33,34] name[34,39] ,[39,40] name[41,47] ,[47,48] name[49,54] ,[54,55] name[56,62] ,[62,63] name[64,69] ,[69,70] ...[71,74] name[74,78] ][78,79] )[79,80] {[81,82] return[85,91] name[92,96] ;[96,97] }[98,99] function[101,109] name[110,134] ([134,135] [[135,136] name[136,141] ,[141,142] name[143,149] ,[149,150] name[151,156] ,[156,157] name[158,164] ,[164,165] name[166,171] ,[171,172] ...[173,176] name[176,180] ][180,181] =[182,183] name[184,204] )[204,205] {[206,207] return[210,216] name[217,221] ;[221,222] }[223,224] function[226,234] name[235,259] ([259,260] [[260,261] name[261,272] ,[272,273] name[274,286] ,[286,287] name[288,299] ,[299,300] name[301,313] ,[313,314] name[315,326] ,[326,327] ...[328,331] name[331,335] ][335,336] =[337,338] [[339,340] num[340,341] ,[341,342] num[343,344] ,[344,345] num[346,347] ,[347,348] num[349,350] ,[350,351] num[352,353] ][353,354] )[354,355] {[356,357] return[360,366] name[367,371] ;[371,372] }[373,374] const[376,381] name[382,406] =[407,408] ([409,410] [[410,411] name[411,416] ,[416,417] name[418,424] ,[424,425] name[426,431] ,[431,432] name[433,439] ,[439,440] name[441,446] ,[446,447] ...[448,451] name[451,455] ][455,456] )[456,457] =>[458,460] {[461,462] return[465,471] name[472,476] ;[476,477] }[478,479] class[481,486] name[487,488] {[489,490] name[493,516] ([516,517] [[517,518] name[518,523] ,[523,524] name[525,531] ,[531,532] name[533,538] ,[538,539] name[540,546] ,[546,547] name[548,553] ,[553,554] ...[555,558] name[558,571] ][571,572] )[572,573] {[574,575] return[580,586] name[587,600] ;[600,601] }[604,605] }[606,607] name[609,616] .[616,617] name[617,621] ([621,622] ([622,623] [[623,624] name[624,635] ,[635,636] name[637,649] ,[649,650] name[651,662] ,[662,663] name[664,676] ,[676,677] name[678,689] ,[689,690] ...[691,694] name[694,698] ][698,699] )[699,700] =>[701,703] {[704,705] return[708,714] name[715,719] ;[719,720] }[721,722] )[722,723] ;[723,724] end=725
```

## parses: tree

```
Program[0,725] sourceType="module"
  body[0]: FunctionDeclaration[0,99]
    id: Identifier[9,32] name="excludeFirstFiveResults"
    params: ArrayPattern[33,79]
      elements[0]: Identifier[34,39] name="first"
      elements[1]: Identifier[41,47] name="second"
      elements[2]: Identifier[49,54] name="third"
      elements[3]: Identifier[56,62] name="fourth"
      elements[4]: Identifier[64,69] name="fifth"
      elements[5]: RestElement[71,78]
        argument: Identifier[74,78] name="rest"
    body: BlockStatement[81,99]
      body: ReturnStatement[85,97]
        argument: Identifier[92,96] name="rest"
  body[1]: FunctionDeclaration[101,224]
    id: Identifier[110,134] name="excludeFirstFiveResults2"
    params: AssignmentPattern[135,204]
      left: ArrayPattern[135,181]
        elements[0]: Identifier[136,141] name="first"
        elements[1]: Identifier[143,149] name="second"
        elements[2]: Identifier[151,156] name="third"
        elements[3]: Identifier[158,164] name="fourth"
        elements[4]: Identifier[166,171] name="fifth"
        elements[5]: RestElement[173,180]
          argument: Identifier[176,180] name="rest"
      right: Identifier[184,204] name="DEFAULT_FIVE_RESULTS"
    body: BlockStatement[206,224]
      body: ReturnStatement[210,222]
        argument: Identifier[217,221] name="rest"
  body[2]: FunctionDeclaration[226,374]
    id: Identifier[235,259] name="excludeFirstFiveResults3"
    params: AssignmentPattern[260,354]
      left: ArrayPattern[260,336]
        elements[0]: Identifier[261,272] name="firstResult"
        elements[1]: Identifier[274,286] name="secondResult"
        elements[2]: Identifier[288,299] name="thirdResult"
        elements[3]: Identifier[301,313] name="fourthResult"
        elements[4]: Identifier[315,326] name="fifthResult"
        elements[5]: RestElement[328,335]
          argument: Identifier[331,335] name="rest"
      right: ArrayExpression[339,354]
        elements[0]: Literal[340,341] value=1 raw="1"
        elements[1]: Literal[343,344] value=2 raw="2"
        elements[2]: Literal[346,347] value=3 raw="3"
        elements[3]: Literal[349,350] value=4 raw="4"
        elements[4]: Literal[352,353] value=5 raw="5"
    body: BlockStatement[356,374]
      body: ReturnStatement[360,372]
        argument: Identifier[367,371] name="rest"
  body[3]: VariableDeclaration[376,479] kind="const"
    declarations: VariableDeclarator[382,479]
      id: Identifier[382,406] name="excludeFirstFiveResults5"
      init: ArrowFunctionExpression[409,479]
        params: ArrayPattern[410,456]
          elements[0]: Identifier[411,416] name="first"
          elements[1]: Identifier[418,424] name="second"
          elements[2]: Identifier[426,431] name="third"
          elements[3]: Identifier[433,439] name="fourth"
          elements[4]: Identifier[441,446] name="fifth"
          elements[5]: RestElement[448,455]
            argument: Identifier[451,455] name="rest"
        body: BlockStatement[461,479]
          body: ReturnStatement[465,477]
            argument: Identifier[472,476] name="rest"
  body[4]: ClassDeclaration[481,607]
    id: Identifier[487,488] name="A"
    body: ClassBody[489,607]
      body: MethodDefinition[493,605] kind="method"
        key: Identifier[493,516] name="excludeFirstFiveResults"
        value: FunctionExpression[516,605]
          params: ArrayPattern[517,572]
            elements[0]: Identifier[518,523] name="first"
            elements[1]: Identifier[525,531] name="second"
            elements[2]: Identifier[533,538] name="third"
            elements[3]: Identifier[540,546] name="fourth"
            elements[4]: Identifier[548,553] name="fifth"
            elements[5]: RestElement[555,571]
              argument: Identifier[558,571] name="restOfResults"
          body: BlockStatement[574,605]
            body: ReturnStatement[580,601]
              argument: Identifier[587,600] name="restOfResults"
  body[5]: ExpressionStatement[609,724]
    expression: CallExpression[609,723]
      callee: MemberExpression[609,621]
        object: Identifier[609,616] name="promise"
        property: Identifier[617,621] name="then"
      arguments: ArrowFunctionExpression[622,722]
        params: ArrayPattern[623,699]
          elements[0]: Identifier[624,635] name="firstResult"
          elements[1]: Identifier[637,649] name="secondResult"
          elements[2]: Identifier[651,662] name="thirdResult"
          elements[3]: Identifier[664,676] name="fourthResult"
          elements[4]: Identifier[678,689] name="fifthResult"
          elements[5]: RestElement[691,698]
            argument: Identifier[694,698] name="rest"
        body: BlockStatement[704,722]
          body: ReturnStatement[708,720]
            argument: Identifier[715,719] name="rest"
```

## prints {"mode":"beautify"}: code

```
function excludeFirstFiveResults(
  [first, second, third, fourth, fifth, ...rest]
) {
  return rest;
}

function excludeFirstFiveResults2(
  [first, second, third, fourth, fifth, ...rest] = DEFAULT_FIVE_RESULTS
) {
  return rest;
}

function excludeFirstFiveResults3(
  [
    firstResult,
    secondResult,
    thirdResult,
    fourthResult,
    fifthResult,
    ...rest
  ] = [1, 2, 3, 4, 5]
) {
  return rest;
}

const excludeFirstFiveResults5 = (
  [first, second, third, fourth, fifth, ...rest]
) => rest;

class A {
  excludeFirstFiveResults(
    [first, second, third, fourth, fifth, ...restOfResults]
  ) {
    return restOfResults;
  }
}

promise.then(
  (
    [firstResult, secondResult, thirdResult, fourthResult, fifthResult, ...rest]
  ) => rest
);
```

## prints {"mode":"minify"}: code

```
function excludeFirstFiveResults([first,second,third,fourth,fifth,...rest]){return rest}function excludeFirstFiveResults2([first,second,third,fourth,fifth,...rest]=DEFAULT_FIVE_RESULTS){return rest}function excludeFirstFiveResults3([firstResult,secondResult,thirdResult,fourthResult,fifthResult,...rest]=[1,2,3,4,5]){return rest}const excludeFirstFiveResults5=([first,second,third,fourth,fifth,...rest])=>rest;class A{excludeFirstFiveResults([first,second,third,fourth,fifth,...restOfResults]){return restOfResults}}promise.then(([firstResult,secondResult,thirdResult,fourthResult,fifthResult,...rest])=>rest);
```

## prints {"mode":"copy"}: code

```
function excludeFirstFiveResults([first, second, third, fourth, fifth, ...rest]) {
  return rest;
}

function excludeFirstFiveResults2([first, second, third, fourth, fifth, ...rest] = DEFAULT_FIVE_RESULTS) {
  return rest;
}

function excludeFirstFiveResults3([firstResult, secondResult, thirdResult, fourthResult, fifthResult, ...rest] = [1, 2, 3, 4, 5]) {
  return rest;
}

const excludeFirstFiveResults5 = ([first, second, third, fourth, fifth, ...rest]) => {
  return rest;
}

class A {
  excludeFirstFiveResults([first, second, third, fourth, fifth, ...restOfResults]) {
    return restOfResults;
  }
}

promise.then(([firstResult, secondResult, thirdResult, fourthResult, fifthResult, ...rest]) => {
  return rest;
});

```
