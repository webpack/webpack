## tokenizes: tokens

```
name[0,2] ([2,3] name[6,38] ,[38,39] name[42,70] ,[70,71] name[74,103] ==/!=/===/!==[104,107] name[108,138] &&[139,141] name[146,179] ?[186,187] name[188,219] :[226,227] name[228,257] )[258,259] ;[259,260] comment[261,323|263,323|261,263]// end=324
```

## parses: tree

```
Program[0,324] sourceType="module"
  body: ExpressionStatement[0,260]
    expression: CallExpression[0,259]
      callee: Identifier[0,2] name="fn"
      arguments[0]: Identifier[6,38] name="bifornCringerMoshedPerplexSawder"
      arguments[1]: Identifier[42,70] name="askTrovenaBeenaDependsRowans"
      arguments[2]: ConditionalExpression[74,257]
        test: LogicalExpression[74,179] operator="&&"
          left: BinaryExpression[74,138] operator="==="
            left: Identifier[74,103] name="glimseGlyphsHazardNoopsTieTie"
            right: Identifier[108,138] name="averredBathersBoxroomBuggyNurl"
          right: Identifier[146,179] name="anodyneCondosMalateOverateRetinol"
        consequent: Identifier[188,219] name="annularCooeedSplicesWalksWayWay"
        alternate: Identifier[228,257] name="kochabCooieGameOnOboleUnweave"
```

## prints {"mode":"beautify"}: code

```
fn(
  bifornCringerMoshedPerplexSawder,
  askTrovenaBeenaDependsRowans,
  glimseGlyphsHazardNoopsTieTie === averredBathersBoxroomBuggyNurl &&
    anodyneCondosMalateOverateRetinol ? annularCooeedSplicesWalksWayWay : kochabCooieGameOnOboleUnweave
);
```

## prints {"mode":"minify"}: code

```
fn(bifornCringerMoshedPerplexSawder,askTrovenaBeenaDependsRowans,glimseGlyphsHazardNoopsTieTie===averredBathersBoxroomBuggyNurl&&anodyneCondosMalateOverateRetinol?annularCooeedSplicesWalksWayWay:kochabCooieGameOnOboleUnweave);
```

## prints {"mode":"copy"}: code

```
fn(
  bifornCringerMoshedPerplexSawder,
  askTrovenaBeenaDependsRowans,
  glimseGlyphsHazardNoopsTieTie === averredBathersBoxroomBuggyNurl &&
    anodyneCondosMalateOverateRetinol
      ? annularCooeedSplicesWalksWayWay
      : kochabCooieGameOnOboleUnweave
);
// TODO(rattrayalex): try to indent consequent/alternate here.

```
