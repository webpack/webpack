## tokenizes: tokens

```
name[0,13] =[14,15] name[16,38] =[39,40] name[41,53] =[54,55] ([56,57] name[60,71] ,[71,72] name[75,86] ,[86,87] )[88,89] =>[90,92] name[93,119] =>[120,122] {[123,124] return[127,133] string[134,139|135,138]="baz" ;[139,140] }[141,142] ;[142,143] name[145,158] =[159,160] name[161,183] =[184,185] name[186,198] =[199,200] ([201,202] name[205,216] ,[216,217] name[220,231] ,[231,232] name[235,248] )[249,250] =>[251,253] name[254,280] =>[281,283] {[284,285] return[288,294] string[295,300|296,299]="baz" ;[300,301] }[302,303] ;[303,304] name[306,319] =[320,321] name[322,344] =[345,346] name[347,359] =[360,361] ([362,363] name[366,377] ,[377,378] name[381,392] ,[392,393] name[396,409] )[410,411] =>[412,414] {[415,416] return[419,425] string[426,431|427,430]="baz" ;[431,432] }[433,434] ;[434,435] const[437,442] name[443,457] =[458,459] name[462,484] =[485,486] name[489,501] =[502,503] ([508,509] name[509,520] ,[520,521] name[522,533] )[533,534] =>[535,537] ([538,539] name[539,565] )[565,566] =>[567,569] {[570,571] return[578,584] string[585,590|586,589]="baz" ;[590,591] }[596,597] ;[597,598] const[600,605] name[606,620] =[621,622] name[625,647] =[648,649] name[652,664] =[665,666] ([671,672] name[672,683] ,[683,684] name[685,696] ,[696,697] name[698,711] )[711,712] =>[713,715] ([720,721] name[721,747] )[747,748] =>[749,751] {[752,753] return[760,766] string[767,772|768,771]="baz" ;[772,773] }[778,779] ;[779,780] const[782,787] name[788,802] =[803,804] name[807,829] =[830,831] name[834,846] =[847,848] ([853,854] name[854,865] ,[865,866] name[867,878] ,[878,879] name[880,893] )[893,894] =>[895,897] {[898,899] return[906,912] string[913,918|914,917]="baz" ;[918,919] }[924,925] ;[925,926] end=927
```

## parses: tree

```
Program[0,927] sourceType="module"
  body[0]: ExpressionStatement[0,143]
    expression: AssignmentExpression[0,142] operator="="
      left: Identifier[0,13] name="bifornCringer"
      right: AssignmentExpression[16,142] operator="="
        left: Identifier[16,38] name="askTrovenaBeenaDepends"
        right: AssignmentExpression[41,142] operator="="
          left: Identifier[41,53] name="glimseGlyphs"
          right: ArrowFunctionExpression[56,142] expression
            params[0]: Identifier[60,71] name="argumentOne"
            params[1]: Identifier[75,86] name="argumentTwo"
            body: ArrowFunctionExpression[93,142]
              params: Identifier[93,119] name="restOfTheArguments12345678"
              body: BlockStatement[123,142]
                body: ReturnStatement[127,140]
                  argument: Literal[134,139] value="baz" raw="\"baz\""
  body[1]: ExpressionStatement[145,304]
    expression: AssignmentExpression[145,303] operator="="
      left: Identifier[145,158] name="bifornCringer"
      right: AssignmentExpression[161,303] operator="="
        left: Identifier[161,183] name="askTrovenaBeenaDepends"
        right: AssignmentExpression[186,303] operator="="
          left: Identifier[186,198] name="glimseGlyphs"
          right: ArrowFunctionExpression[201,303] expression
            params[0]: Identifier[205,216] name="argumentOne"
            params[1]: Identifier[220,231] name="argumentTwo"
            params[2]: Identifier[235,248] name="argumentThree"
            body: ArrowFunctionExpression[254,303]
              params: Identifier[254,280] name="restOfTheArguments12345678"
              body: BlockStatement[284,303]
                body: ReturnStatement[288,301]
                  argument: Literal[295,300] value="baz" raw="\"baz\""
  body[2]: ExpressionStatement[306,435]
    expression: AssignmentExpression[306,434] operator="="
      left: Identifier[306,319] name="bifornCringer"
      right: AssignmentExpression[322,434] operator="="
        left: Identifier[322,344] name="askTrovenaBeenaDepends"
        right: AssignmentExpression[347,434] operator="="
          left: Identifier[347,359] name="glimseGlyphs"
          right: ArrowFunctionExpression[362,434]
            params[0]: Identifier[366,377] name="argumentOne"
            params[1]: Identifier[381,392] name="argumentTwo"
            params[2]: Identifier[396,409] name="argumentThree"
            body: BlockStatement[415,434]
              body: ReturnStatement[419,432]
                argument: Literal[426,431] value="baz" raw="\"baz\""
  body[3]: VariableDeclaration[437,598] kind="const"
    declarations: VariableDeclarator[443,597]
      id: Identifier[443,457] name="bifornCringer1"
      init: AssignmentExpression[462,597] operator="="
        left: Identifier[462,484] name="askTrovenaBeenaDepends"
        right: AssignmentExpression[489,597] operator="="
          left: Identifier[489,501] name="glimseGlyphs"
          right: ArrowFunctionExpression[508,597] expression
            params[0]: Identifier[509,520] name="argumentOne"
            params[1]: Identifier[522,533] name="argumentTwo"
            body: ArrowFunctionExpression[538,597]
              params: Identifier[539,565] name="restOfTheArguments12345678"
              body: BlockStatement[570,597]
                body: ReturnStatement[578,591]
                  argument: Literal[585,590] value="baz" raw="\"baz\""
  body[4]: VariableDeclaration[600,780] kind="const"
    declarations: VariableDeclarator[606,779]
      id: Identifier[606,620] name="bifornCringer2"
      init: AssignmentExpression[625,779] operator="="
        left: Identifier[625,647] name="askTrovenaBeenaDepends"
        right: AssignmentExpression[652,779] operator="="
          left: Identifier[652,664] name="glimseGlyphs"
          right: ArrowFunctionExpression[671,779] expression
            params[0]: Identifier[672,683] name="argumentOne"
            params[1]: Identifier[685,696] name="argumentTwo"
            params[2]: Identifier[698,711] name="argumentThree"
            body: ArrowFunctionExpression[720,779]
              params: Identifier[721,747] name="restOfTheArguments12345678"
              body: BlockStatement[752,779]
                body: ReturnStatement[760,773]
                  argument: Literal[767,772] value="baz" raw="\"baz\""
  body[5]: VariableDeclaration[782,926] kind="const"
    declarations: VariableDeclarator[788,925]
      id: Identifier[788,802] name="bifornCringer3"
      init: AssignmentExpression[807,925] operator="="
        left: Identifier[807,829] name="askTrovenaBeenaDepends"
        right: AssignmentExpression[834,925] operator="="
          left: Identifier[834,846] name="glimseGlyphs"
          right: ArrowFunctionExpression[853,925]
            params[0]: Identifier[854,865] name="argumentOne"
            params[1]: Identifier[867,878] name="argumentTwo"
            params[2]: Identifier[880,893] name="argumentThree"
            body: BlockStatement[898,925]
              body: ReturnStatement[906,919]
                argument: Literal[913,918] value="baz" raw="\"baz\""
```

## prints {"mode":"beautify"}: code

```
bifornCringer =
  askTrovenaBeenaDepends =
    glimseGlyphs =
      (argumentOne, argumentTwo) => restOfTheArguments12345678 => "baz";
bifornCringer =
  askTrovenaBeenaDepends =
    glimseGlyphs =
      (
        argumentOne,
        argumentTwo,
        argumentThree
      ) => restOfTheArguments12345678 => "baz";
bifornCringer =
  askTrovenaBeenaDepends =
    glimseGlyphs = (argumentOne, argumentTwo, argumentThree) => "baz";
const bifornCringer1 =
  askTrovenaBeenaDepends =
    glimseGlyphs =
      (argumentOne, argumentTwo) => restOfTheArguments12345678 => "baz";
const bifornCringer2 =
  askTrovenaBeenaDepends =
    glimseGlyphs =
      (
        argumentOne,
        argumentTwo,
        argumentThree
      ) => restOfTheArguments12345678 => "baz";
const bifornCringer3 =
  askTrovenaBeenaDepends =
    glimseGlyphs = (argumentOne, argumentTwo, argumentThree) => "baz";
```

## prints {"mode":"minify"}: code

```
bifornCringer=askTrovenaBeenaDepends=glimseGlyphs=(argumentOne,argumentTwo)=>restOfTheArguments12345678=>"baz";bifornCringer=askTrovenaBeenaDepends=glimseGlyphs=(argumentOne,argumentTwo,argumentThree)=>restOfTheArguments12345678=>"baz";bifornCringer=askTrovenaBeenaDepends=glimseGlyphs=(argumentOne,argumentTwo,argumentThree)=>"baz";const bifornCringer1=askTrovenaBeenaDepends=glimseGlyphs=(argumentOne,argumentTwo)=>restOfTheArguments12345678=>"baz";const bifornCringer2=askTrovenaBeenaDepends=glimseGlyphs=(argumentOne,argumentTwo,argumentThree)=>restOfTheArguments12345678=>"baz";const bifornCringer3=askTrovenaBeenaDepends=glimseGlyphs=(argumentOne,argumentTwo,argumentThree)=>"baz";
```

## prints {"mode":"copy"}: code

```
bifornCringer = askTrovenaBeenaDepends = glimseGlyphs = (
  argumentOne,
  argumentTwo,
) => restOfTheArguments12345678 => {
  return "baz";
};

bifornCringer = askTrovenaBeenaDepends = glimseGlyphs = (
  argumentOne,
  argumentTwo,
  argumentThree
) => restOfTheArguments12345678 => {
  return "baz";
};

bifornCringer = askTrovenaBeenaDepends = glimseGlyphs = (
  argumentOne,
  argumentTwo,
  argumentThree
) => {
  return "baz";
};

const bifornCringer1 =
  askTrovenaBeenaDepends =
  glimseGlyphs =
    (argumentOne, argumentTwo) => (restOfTheArguments12345678) => {
      return "baz";
    };

const bifornCringer2 =
  askTrovenaBeenaDepends =
  glimseGlyphs =
    (argumentOne, argumentTwo, argumentThree) =>
    (restOfTheArguments12345678) => {
      return "baz";
    };

const bifornCringer3 =
  askTrovenaBeenaDepends =
  glimseGlyphs =
    (argumentOne, argumentTwo, argumentThree) => {
      return "baz";
    };

```
