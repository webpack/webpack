## tokenizes: tokens

```
name[0,2] ([2,3] name[6,7] ,[7,8] name[11,40] ==/!=/===/!==[41,44] name[45,75] &&[76,78] comment[83,110|85,110|83,85]// name[115,148] ?[155,156] name[157,188] :[195,196] name[197,226] )[227,228] ;[228,229] new[231,234] name[235,237] ([237,238] name[241,242] ,[242,243] name[246,275] ==/!=/===/!==[276,279] name[280,310] &&[311,313] comment[318,345|320,345|318,320]// name[350,383] ?[390,391] name[392,423] :[430,431] name[432,461] )[462,463] ;[463,464] name[466,468] ([468,469] name[472,501] ==/!=/===/!==[502,505] name[506,536] &&[537,539] comment[544,571|546,571|544,546]// name[576,609] ?[616,617] name[618,649] :[656,657] name[658,687] )[688,689] ;[689,690] new[692,695] name[696,698] ([698,699] name[702,731] ==/!=/===/!==[732,735] name[736,766] &&[767,769] comment[774,801|776,801|774,776]// name[806,839] ?[846,847] name[848,879] :[886,887] name[888,917] )[918,919] ;[919,920] comment[922,1104|924,1104|922,924]// {[1105,1106] {[1106,1107] name[1111,1127] =[1128,1129] new[1130,1133] name[1134,1147] ([1147,1148] name[1155,1162] .[1162,1163] name[1163,1172] ?[1181,1182] string[1183,1193|1184,1192]="Infinity" :[1202,1203] ([1204,1205] name[1205,1212] .[1212,1213] name[1213,1226] ?.[1226,1228] name[1228,1232] ??[1233,1235] name[1246,1285] )[1285,1286] ,[1286,1287] )[1292,1293] ;[1293,1294] name[1299,1315] =[1316,1317] name[1318,1335] ([1335,1336] name[1343,1350] .[1350,1351] name[1351,1360] ?[1369,1370] string[1371,1381|1372,1380]="Infinity" :[1390,1391] ([1392,1393] name[1393,1400] .[1400,1401] name[1401,1414] ?.[1414,1416] name[1416,1420] ??[1421,1423] name[1434,1473] )[1473,1474] ,[1474,1475] )[1480,1481] ;[1481,1482] }[1482,1483] }[1483,1484] end=1485
```

## parses: tree

```
Program[0,1485] sourceType="module"
  body[0]: ExpressionStatement[0,229]
    expression: CallExpression[0,228]
      callee: Identifier[0,2] name="fn"
      arguments[0]: Identifier[6,7] name="_"
      arguments[1]: ConditionalExpression[11,226]
        test: LogicalExpression[11,148] operator="&&"
          left: BinaryExpression[11,75] operator="==="
            left: Identifier[11,40] name="glimseGlyphsHazardNoopsTieTie"
            right: Identifier[45,75] name="averredBathersBoxroomBuggyNurl"
          right: Identifier[115,148] name="anodyneCondosMalateOverateRetinol"
        consequent: Identifier[157,188] name="annularCooeedSplicesWalksWayWay"
        alternate: Identifier[197,226] name="kochabCooieGameOnOboleUnweave"
  body[1]: ExpressionStatement[231,464]
    expression: NewExpression[231,463]
      callee: Identifier[235,237] name="fn"
      arguments[0]: Identifier[241,242] name="_"
      arguments[1]: ConditionalExpression[246,461]
        test: LogicalExpression[246,383] operator="&&"
          left: BinaryExpression[246,310] operator="==="
            left: Identifier[246,275] name="glimseGlyphsHazardNoopsTieTie"
            right: Identifier[280,310] name="averredBathersBoxroomBuggyNurl"
          right: Identifier[350,383] name="anodyneCondosMalateOverateRetinol"
        consequent: Identifier[392,423] name="annularCooeedSplicesWalksWayWay"
        alternate: Identifier[432,461] name="kochabCooieGameOnOboleUnweave"
  body[2]: ExpressionStatement[466,690]
    expression: CallExpression[466,689]
      callee: Identifier[466,468] name="fn"
      arguments: ConditionalExpression[472,687]
        test: LogicalExpression[472,609] operator="&&"
          left: BinaryExpression[472,536] operator="==="
            left: Identifier[472,501] name="glimseGlyphsHazardNoopsTieTie"
            right: Identifier[506,536] name="averredBathersBoxroomBuggyNurl"
          right: Identifier[576,609] name="anodyneCondosMalateOverateRetinol"
        consequent: Identifier[618,649] name="annularCooeedSplicesWalksWayWay"
        alternate: Identifier[658,687] name="kochabCooieGameOnOboleUnweave"
  body[3]: ExpressionStatement[692,920]
    expression: NewExpression[692,919]
      callee: Identifier[696,698] name="fn"
      arguments: ConditionalExpression[702,917]
        test: LogicalExpression[702,839] operator="&&"
          left: BinaryExpression[702,766] operator="==="
            left: Identifier[702,731] name="glimseGlyphsHazardNoopsTieTie"
            right: Identifier[736,766] name="averredBathersBoxroomBuggyNurl"
          right: Identifier[806,839] name="anodyneCondosMalateOverateRetinol"
        consequent: Identifier[848,879] name="annularCooeedSplicesWalksWayWay"
        alternate: Identifier[888,917] name="kochabCooieGameOnOboleUnweave"
  body[4]: BlockStatement[1105,1484]
    body: BlockStatement[1106,1483]
      body[0]: ExpressionStatement[1111,1294]
        expression: AssignmentExpression[1111,1293] operator="="
          left: Identifier[1111,1127] name="RESOLUTION_CACHE"
          right: NewExpression[1130,1293]
            callee: Identifier[1134,1147] name="ExpiringCache"
            arguments: ConditionalExpression[1155,1286]
              test: MemberExpression[1155,1172]
                object: Identifier[1155,1162] name="options"
                property: Identifier[1163,1172] name="singleRun"
              consequent: Literal[1183,1193] value="Infinity" raw="'Infinity'"
              alternate: LogicalExpression[1205,1285] operator="??"
                left: ChainExpression[1205,1232]
                  expression: MemberExpression[1205,1232] optional
                    object: MemberExpression[1205,1226]
                      object: Identifier[1205,1212] name="options"
                      property: Identifier[1213,1226] name="cacheLifetime"
                    property: Identifier[1228,1232] name="glob"
                right: Identifier[1246,1285] name="DEFAULT_TSCONFIG_CACHE_DURATION_SECONDS"
      body[1]: ExpressionStatement[1299,1482]
        expression: AssignmentExpression[1299,1481] operator="="
          left: Identifier[1299,1315] name="RESOLUTION_CACHE"
          right: CallExpression[1318,1481]
            callee: Identifier[1318,1335] name="new_ExpiringCache"
            arguments: ConditionalExpression[1343,1474]
              test: MemberExpression[1343,1360]
                object: Identifier[1343,1350] name="options"
                property: Identifier[1351,1360] name="singleRun"
              consequent: Literal[1371,1381] value="Infinity" raw="'Infinity'"
              alternate: LogicalExpression[1393,1473] operator="??"
                left: ChainExpression[1393,1420]
                  expression: MemberExpression[1393,1420] optional
                    object: MemberExpression[1393,1414]
                      object: Identifier[1393,1400] name="options"
                      property: Identifier[1401,1414] name="cacheLifetime"
                    property: Identifier[1416,1420] name="glob"
                right: Identifier[1434,1473] name="DEFAULT_TSCONFIG_CACHE_DURATION_SECONDS"
```

## prints {"mode":"beautify"}: code

```
fn(
  _,
  glimseGlyphsHazardNoopsTieTie === averredBathersBoxroomBuggyNurl &&
    anodyneCondosMalateOverateRetinol ? annularCooeedSplicesWalksWayWay : kochabCooieGameOnOboleUnweave
);

new fn(
  _,
  glimseGlyphsHazardNoopsTieTie === averredBathersBoxroomBuggyNurl &&
    anodyneCondosMalateOverateRetinol ? annularCooeedSplicesWalksWayWay : kochabCooieGameOnOboleUnweave
);

fn(
  glimseGlyphsHazardNoopsTieTie === averredBathersBoxroomBuggyNurl &&
    anodyneCondosMalateOverateRetinol ? annularCooeedSplicesWalksWayWay : kochabCooieGameOnOboleUnweave
);

new fn(
  glimseGlyphsHazardNoopsTieTie === averredBathersBoxroomBuggyNurl &&
    anodyneCondosMalateOverateRetinol ? annularCooeedSplicesWalksWayWay : kochabCooieGameOnOboleUnweave
);
{
  {
    RESOLUTION_CACHE =
      new ExpiringCache(
        options.singleRun ? "Infinity" : options.cacheLifetime?.glob ??
          DEFAULT_TSCONFIG_CACHE_DURATION_SECONDS
      );
    RESOLUTION_CACHE =
      new_ExpiringCache(
        options.singleRun ? "Infinity" : options.cacheLifetime?.glob ??
          DEFAULT_TSCONFIG_CACHE_DURATION_SECONDS
      );
  }
}
```

## prints {"mode":"minify"}: code

```
fn(_,glimseGlyphsHazardNoopsTieTie===averredBathersBoxroomBuggyNurl&&anodyneCondosMalateOverateRetinol?annularCooeedSplicesWalksWayWay:kochabCooieGameOnOboleUnweave);new fn(_,glimseGlyphsHazardNoopsTieTie===averredBathersBoxroomBuggyNurl&&anodyneCondosMalateOverateRetinol?annularCooeedSplicesWalksWayWay:kochabCooieGameOnOboleUnweave);fn(glimseGlyphsHazardNoopsTieTie===averredBathersBoxroomBuggyNurl&&anodyneCondosMalateOverateRetinol?annularCooeedSplicesWalksWayWay:kochabCooieGameOnOboleUnweave);new fn(glimseGlyphsHazardNoopsTieTie===averredBathersBoxroomBuggyNurl&&anodyneCondosMalateOverateRetinol?annularCooeedSplicesWalksWayWay:kochabCooieGameOnOboleUnweave);{{RESOLUTION_CACHE=new ExpiringCache(options.singleRun?"Infinity":options.cacheLifetime?.glob??DEFAULT_TSCONFIG_CACHE_DURATION_SECONDS);RESOLUTION_CACHE=new_ExpiringCache(options.singleRun?"Infinity":options.cacheLifetime?.glob??DEFAULT_TSCONFIG_CACHE_DURATION_SECONDS)}}
```

## prints {"mode":"copy"}: code

```
fn(
  _,
  glimseGlyphsHazardNoopsTieTie === averredBathersBoxroomBuggyNurl &&
    // Should this line indent?
    anodyneCondosMalateOverateRetinol
      ? annularCooeedSplicesWalksWayWay
      : kochabCooieGameOnOboleUnweave
);

new fn(
  _,
  glimseGlyphsHazardNoopsTieTie === averredBathersBoxroomBuggyNurl &&
    // Should this line indent?
    anodyneCondosMalateOverateRetinol
      ? annularCooeedSplicesWalksWayWay
      : kochabCooieGameOnOboleUnweave
);

fn(
  glimseGlyphsHazardNoopsTieTie === averredBathersBoxroomBuggyNurl &&
    // Should this line indent?
    anodyneCondosMalateOverateRetinol
      ? annularCooeedSplicesWalksWayWay
      : kochabCooieGameOnOboleUnweave
);

new fn(
  glimseGlyphsHazardNoopsTieTie === averredBathersBoxroomBuggyNurl &&
    // Should this line indent?
    anodyneCondosMalateOverateRetinol
      ? annularCooeedSplicesWalksWayWay
      : kochabCooieGameOnOboleUnweave
);

// https://github.com/typescript-eslint/typescript-eslint/blob/ea2ee6b65a2f14dd2c3fc8d12be969cbeaef80a8/packages/typescript-estree/src/parseSettings/resolveProjectList.ts#L75C1-L80C7
{{    RESOLUTION_CACHE = new ExpiringCache(
      options.singleRun
        ? 'Infinity'
        : (options.cacheLifetime?.glob ??
          DEFAULT_TSCONFIG_CACHE_DURATION_SECONDS),
    );
    RESOLUTION_CACHE = new_ExpiringCache(
      options.singleRun
        ? 'Infinity'
        : (options.cacheLifetime?.glob ??
          DEFAULT_TSCONFIG_CACHE_DURATION_SECONDS),
    );}}

```
