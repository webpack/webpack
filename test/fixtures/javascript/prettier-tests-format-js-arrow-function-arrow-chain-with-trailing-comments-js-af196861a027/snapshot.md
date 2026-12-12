## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] name[5,37] )[37,38] =>[39,41] ([42,43] ([43,44] name[44,72] ,[72,73] name[74,103] )[103,104] =>[105,107] ([108,109] name[109,112] )[112,113] =>[114,116] {[117,118] name[121,151] ([151,152] )[152,153] ;[153,154] }[155,156] comment[157,164|159,164|157,159]// )[165,166] name[168,170] =[171,172] ([173,174] name[174,175] )[175,176] =>[177,179] ([180,181] ([181,182] name[182,211] ,[211,212] name[213,242] ,[242,243] name[244,273] )[273,274] =>[275,277] {[278,279] name[282,283] ([283,284] )[284,285] ;[285,286] }[287,288] comment[289,296|291,294|289,291]/* comment[297,306|299,306|297,299]// )[307,308] end=309
```

## parses: tree

```
Program[0,309] sourceType="module"
  body[0]: ExpressionStatement[0,166]
    expression: AssignmentExpression[0,166] operator="="
      left: Identifier[0,1] name="x"
      right: ArrowFunctionExpression[4,166] expression
        params: Identifier[5,37] name="bifornCringerMoshedPerplexSawder"
        body: ArrowFunctionExpression[43,156] expression
          params[0]: Identifier[44,72] name="askTrovenaBeenaDependsRowans"
          params[1]: Identifier[74,103] name="glimseGlyphsHazardNoopsTieTie"
          body: ArrowFunctionExpression[108,156]
            params: Identifier[109,112] name="f00"
            body: BlockStatement[117,156]
              body: ExpressionStatement[121,154]
                expression: CallExpression[121,153]
                  callee: Identifier[121,151] name="averredBathersBoxroomBuggyNurl"
  body[1]: ExpressionStatement[168,308]
    expression: AssignmentExpression[168,308] operator="="
      left: Identifier[168,170] name="x2"
      right: ArrowFunctionExpression[173,308] expression
        params: Identifier[174,175] name="a"
        body: ArrowFunctionExpression[181,288]
          params[0]: Identifier[182,211] name="askTrovenaBeenaDependsRowans1"
          params[1]: Identifier[213,242] name="askTrovenaBeenaDependsRowans2"
          params[2]: Identifier[244,273] name="askTrovenaBeenaDependsRowans3"
          body: BlockStatement[278,288]
            body: ExpressionStatement[282,286]
              expression: CallExpression[282,285]
                callee: Identifier[282,283] name="c"
```

## prints {"mode":"beautify"}: code

```
x =
  bifornCringerMoshedPerplexSawder => (
    askTrovenaBeenaDependsRowans,
    glimseGlyphsHazardNoopsTieTie
  ) => f00 => {
    averredBathersBoxroomBuggyNurl();
  };
x2 =
  a => (
    askTrovenaBeenaDependsRowans1,
    askTrovenaBeenaDependsRowans2,
    askTrovenaBeenaDependsRowans3
  ) => {
    c();
  };
```

## prints {"mode":"minify"}: code

```
x=bifornCringerMoshedPerplexSawder=>(askTrovenaBeenaDependsRowans,glimseGlyphsHazardNoopsTieTie)=>f00=>{averredBathersBoxroomBuggyNurl()};x2=a=>(askTrovenaBeenaDependsRowans1,askTrovenaBeenaDependsRowans2,askTrovenaBeenaDependsRowans3)=>{c()};
```

## prints {"mode":"copy"}: code

```
x = (bifornCringerMoshedPerplexSawder) => ((askTrovenaBeenaDependsRowans, glimseGlyphsHazardNoopsTieTie) => (f00) => {
  averredBathersBoxroomBuggyNurl();
} // BOOM
)

x2 = (a) => ((askTrovenaBeenaDependsRowans1, askTrovenaBeenaDependsRowans2, askTrovenaBeenaDependsRowans3) => {
  c();
} /* ! */ // KABOOM
)

```
