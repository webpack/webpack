## tokenizes: tokens

```
const[0,5] name[6,35] =[36,37] comment[38,44|40,44|38,40]// name[51,82] ;[82,83] const[85,90] name[91,123] =[124,125] comment[126,132|128,132|126,128]// name[135,164] +/-[165,166] name[169,199] +/-[200,201] name[204,237] ;[237,238] end=239
```

## parses: tree

```
Program[0,239] sourceType="module"
  body[0]: VariableDeclaration[0,83] kind="const"
    declarations: VariableDeclarator[6,82]
      id: Identifier[6,35] name="kochabCooieGameOnOboleUnweave"
      init: Identifier[51,82] name="annularCooeedSplicesWalksWayWay"
  body[1]: VariableDeclaration[85,238] kind="const"
    declarations: VariableDeclarator[91,237]
      id: Identifier[91,123] name="bifornCringerMoshedPerplexSawder"
      init: BinaryExpression[135,237] operator="-"
        left: BinaryExpression[135,199] operator="+"
          left: Identifier[135,164] name="glimseGlyphsHazardNoopsTieTie"
          right: Identifier[169,199] name="averredBathersBoxroomBuggyNurl"
        right: Identifier[204,237] name="anodyneCondosMalateOverateRetinol"
```

## prints {"mode":"beautify"}: code

```
const kochabCooieGameOnOboleUnweave = annularCooeedSplicesWalksWayWay;

const bifornCringerMoshedPerplexSawder =
  glimseGlyphsHazardNoopsTieTie + averredBathersBoxroomBuggyNurl -
  anodyneCondosMalateOverateRetinol;
```

## prints {"mode":"minify"}: code

```
const kochabCooieGameOnOboleUnweave=annularCooeedSplicesWalksWayWay;const bifornCringerMoshedPerplexSawder=glimseGlyphsHazardNoopsTieTie+averredBathersBoxroomBuggyNurl-anodyneCondosMalateOverateRetinol;
```

## prints {"mode":"copy"}: code

```
const kochabCooieGameOnOboleUnweave = // ???
      annularCooeedSplicesWalksWayWay;

const bifornCringerMoshedPerplexSawder = // !!!
  glimseGlyphsHazardNoopsTieTie +
  averredBathersBoxroomBuggyNurl -
  anodyneCondosMalateOverateRetinol;

```
