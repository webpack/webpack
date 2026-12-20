## tokenizes: tokens

```
name[0,32] =[33,34] ([35,36] name[41,70] ?.[75,77] name[78,108] ?.[113,115] name[115,148] )[151,152] .[155,156] name[156,187] .[190,191] name[191,222] ([222,223] name[223,254] )[254,255] .[258,259] name[259,290] ([290,291] )[291,292] ;[292,293] name[295,327] =[328,329] ([330,331] name[336,365] ?.[370,372] name[373,403] ?.[408,410] name[410,443] )[446,447] ?.[450,452] name[452,483] .[486,487] name[487,518] ([518,519] name[519,550] )[550,551] .[554,555] name[555,586] ([586,587] )[587,588] ;[588,589] end=590
```

## parses: tree

```
Program[0,590] sourceType="module"
  body[0]: ExpressionStatement[0,293]
    expression: AssignmentExpression[0,292] operator="="
      left: Identifier[0,32] name="bifornCringerMoshedPerplexSawder"
      right: CallExpression[35,292]
        callee: MemberExpression[35,290]
          object: CallExpression[35,255]
            callee: MemberExpression[35,222]
              object: MemberExpression[35,187]
                object: ChainExpression[41,148]
                  expression: MemberExpression[41,148] optional
                    object: MemberExpression[41,108] optional
                      object: Identifier[41,70] name="glimseGlyphsHazardNoopsTieTie"
                      property: Identifier[78,108] name="averredBathersBoxroomBuggyNurl"
                    property: Identifier[115,148] name="anodyneCondosMalateOverateRetinol"
                property: Identifier[156,187] name="annularCooeedSplicesWalksWayWay"
              property: Identifier[191,222] name="annularCooeedSplicesWalksWayWay"
            arguments: Identifier[223,254] name="annularCooeedSplicesWalksWayWay"
          property: Identifier[259,290] name="annularCooeedSplicesWalksWayWay"
  body[1]: ExpressionStatement[295,589]
    expression: AssignmentExpression[295,588] operator="="
      left: Identifier[295,327] name="bifornCringerMoshedPerplexSawder"
      right: ChainExpression[330,588]
        expression: CallExpression[330,588]
          callee: MemberExpression[330,586]
            object: CallExpression[330,551]
              callee: MemberExpression[330,518]
                object: MemberExpression[330,483] optional
                  object: ChainExpression[336,443]
                    expression: MemberExpression[336,443] optional
                      object: MemberExpression[336,403] optional
                        object: Identifier[336,365] name="glimseGlyphsHazardNoopsTieTie"
                        property: Identifier[373,403] name="averredBathersBoxroomBuggyNurl"
                      property: Identifier[410,443] name="anodyneCondosMalateOverateRetinol"
                  property: Identifier[452,483] name="annularCooeedSplicesWalksWayWay"
                property: Identifier[487,518] name="annularCooeedSplicesWalksWayWay"
              arguments: Identifier[519,550] name="annularCooeedSplicesWalksWayWay"
            property: Identifier[555,586] name="annularCooeedSplicesWalksWayWay"
```

## prints {"mode":"beautify"}: code

```
bifornCringerMoshedPerplexSawder =
  (
    glimseGlyphsHazardNoopsTieTie?.averredBathersBoxroomBuggyNurl
      ?.anodyneCondosMalateOverateRetinol
  ).annularCooeedSplicesWalksWayWay
    .annularCooeedSplicesWalksWayWay(annularCooeedSplicesWalksWayWay)
    .annularCooeedSplicesWalksWayWay();

bifornCringerMoshedPerplexSawder =
  (
    glimseGlyphsHazardNoopsTieTie?.averredBathersBoxroomBuggyNurl
      ?.anodyneCondosMalateOverateRetinol
  )?.annularCooeedSplicesWalksWayWay
    .annularCooeedSplicesWalksWayWay(annularCooeedSplicesWalksWayWay)
    .annularCooeedSplicesWalksWayWay();
```

## prints {"mode":"minify"}: code

```
bifornCringerMoshedPerplexSawder=(glimseGlyphsHazardNoopsTieTie?.averredBathersBoxroomBuggyNurl?.anodyneCondosMalateOverateRetinol).annularCooeedSplicesWalksWayWay.annularCooeedSplicesWalksWayWay(annularCooeedSplicesWalksWayWay).annularCooeedSplicesWalksWayWay();bifornCringerMoshedPerplexSawder=(glimseGlyphsHazardNoopsTieTie?.averredBathersBoxroomBuggyNurl?.anodyneCondosMalateOverateRetinol)?.annularCooeedSplicesWalksWayWay.annularCooeedSplicesWalksWayWay(annularCooeedSplicesWalksWayWay).annularCooeedSplicesWalksWayWay();
```

## prints {"mode":"copy"}: code

```
bifornCringerMoshedPerplexSawder = (
    glimseGlyphsHazardNoopsTieTie
    ?. averredBathersBoxroomBuggyNurl
    ?.anodyneCondosMalateOverateRetinol
  )
  .annularCooeedSplicesWalksWayWay
  .annularCooeedSplicesWalksWayWay(annularCooeedSplicesWalksWayWay)
  .annularCooeedSplicesWalksWayWay();

bifornCringerMoshedPerplexSawder = (
    glimseGlyphsHazardNoopsTieTie
    ?. averredBathersBoxroomBuggyNurl
    ?.anodyneCondosMalateOverateRetinol
  )
  ?.annularCooeedSplicesWalksWayWay
  .annularCooeedSplicesWalksWayWay(annularCooeedSplicesWalksWayWay)
  .annularCooeedSplicesWalksWayWay();

```
