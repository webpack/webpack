## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] const[17,22] name[23,34] =[35,36] name[37,51] ([51,52] name[52,62] )[62,63] .[63,64] name[64,70] ([70,71] name[76,82] =>[83,85] name[86,92] &&[93,95] name[96,102] .[102,103] name[103,121] ([121,122] )[122,123] &&[124,126] !/~[127,128] name[128,134] .[134,135] name[135,142] ([142,143] )[143,144] &&[145,147] name[148,154] .[154,155] name[155,165] ([165,166] )[166,167] )[170,171] }[172,173] function[175,183] name[184,186] ([186,187] )[187,188] {[189,190] const[193,198] name[199,210] =[211,212] name[213,227] ([227,228] name[228,238] )[238,239] .[239,240] name[240,243] ([243,244] name[249,255] =>[256,258] name[259,265] &&[266,268] name[269,275] .[275,276] name[276,294] ([294,295] )[295,296] &&[297,299] !/~[300,301] name[301,307] .[307,308] name[308,315] ([315,316] )[316,317] &&[318,320] name[321,327] .[327,328] name[328,338] ([338,339] )[339,340] &&[341,343] {[344,345] name[352,354] :[354,355] name[356,362] .[362,363] name[363,365] }[370,371] )[374,375] }[376,377] ([379,380] ([380,381] name[381,382] )[382,383] =>[384,386] name[387,388] )[388,389] +/-[390,391] string[392,394|393,393]="" ;[394,395] string[396,398|397,397]="" +/-[399,400] ([401,402] ([402,403] name[403,404] )[404,405] =>[406,408] name[409,410] )[410,411] ;[411,412] end=413
```

## parses: tree

```
Program[0,413] sourceType="module"
  body[0]: FunctionDeclaration[0,173]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,173]
      body: VariableDeclaration[17,171] kind="const"
        declarations: VariableDeclarator[23,171]
          id: Identifier[23,34] name="appEntities"
          init: CallExpression[37,171]
            callee: MemberExpression[37,70]
              object: CallExpression[37,63]
                callee: Identifier[37,51] name="getAppEntities"
                arguments: Identifier[52,62] name="loadObject"
              property: Identifier[64,70] name="filter"
            arguments: ArrowFunctionExpression[76,167] expression
              params: Identifier[76,82] name="entity"
              body: LogicalExpression[86,167] operator="&&"
                left: LogicalExpression[86,144] operator="&&"
                  left: LogicalExpression[86,123] operator="&&"
                    left: Identifier[86,92] name="entity"
                    right: CallExpression[96,123]
                      callee: MemberExpression[96,121]
                        object: Identifier[96,102] name="entity"
                        property: Identifier[103,121] name="isInstallAvailable"
                  right: UnaryExpression[127,144] prefix operator="!"
                    argument: CallExpression[128,144]
                      callee: MemberExpression[128,142]
                        object: Identifier[128,134] name="entity"
                        property: Identifier[135,142] name="isQueue"
                right: CallExpression[148,167]
                  callee: MemberExpression[148,165]
                    object: Identifier[148,154] name="entity"
                    property: Identifier[155,165] name="isDisabled"
  body[1]: FunctionDeclaration[175,377]
    id: Identifier[184,186] name="f2"
    body: BlockStatement[189,377]
      body: VariableDeclaration[193,375] kind="const"
        declarations: VariableDeclarator[199,375]
          id: Identifier[199,210] name="appEntities"
          init: CallExpression[213,375]
            callee: MemberExpression[213,243]
              object: CallExpression[213,239]
                callee: Identifier[213,227] name="getAppEntities"
                arguments: Identifier[228,238] name="loadObject"
              property: Identifier[240,243] name="map"
            arguments: ArrowFunctionExpression[249,371] expression
              params: Identifier[249,255] name="entity"
              body: LogicalExpression[259,371] operator="&&"
                left: LogicalExpression[259,340] operator="&&"
                  left: LogicalExpression[259,317] operator="&&"
                    left: LogicalExpression[259,296] operator="&&"
                      left: Identifier[259,265] name="entity"
                      right: CallExpression[269,296]
                        callee: MemberExpression[269,294]
                          object: Identifier[269,275] name="entity"
                          property: Identifier[276,294] name="isInstallAvailable"
                    right: UnaryExpression[300,317] prefix operator="!"
                      argument: CallExpression[301,317]
                        callee: MemberExpression[301,315]
                          object: Identifier[301,307] name="entity"
                          property: Identifier[308,315] name="isQueue"
                  right: CallExpression[321,340]
                    callee: MemberExpression[321,338]
                      object: Identifier[321,327] name="entity"
                      property: Identifier[328,338] name="isDisabled"
                right: ObjectExpression[344,371]
                  properties: Property[352,365] kind="init"
                    key: Identifier[352,354] name="id"
                    value: MemberExpression[356,365]
                      object: Identifier[356,362] name="entity"
                      property: Identifier[363,365] name="id"
  body[2]: ExpressionStatement[379,395]
    expression: BinaryExpression[379,394] operator="+"
      left: ArrowFunctionExpression[380,388] expression
        params: Identifier[381,382] name="x"
        body: Identifier[387,388] name="x"
      right: Literal[392,394] raw="''"
  body[3]: ExpressionStatement[396,412]
    expression: BinaryExpression[396,411] operator="+"
      left: Literal[396,398] raw="''"
      right: ArrowFunctionExpression[402,410] expression
        params: Identifier[403,404] name="x"
        body: Identifier[409,410] name="x"
```

## prints {"mode":"beautify"}: code

```
function f() {
  const appEntities =
    getAppEntities(loadObject).filter(
      (entity) => entity && entity.isInstallAvailable() && !entity.isQueue() &&
        entity.isDisabled()
    );
}

function f2() {
  const appEntities =
    getAppEntities(loadObject).map(
      (entity) => entity && entity.isInstallAvailable() && !entity.isQueue() &&
        entity.isDisabled() &&
        {
          id: entity.id,
        }
    );
}

((x) => x) + "";
"" + ((x) => x);
```

## prints {"mode":"minify"}: code

```
function f(){const appEntities=getAppEntities(loadObject).filter(entity=>entity&&entity.isInstallAvailable()&&!entity.isQueue()&&entity.isDisabled())}function f2(){const appEntities=getAppEntities(loadObject).map(entity=>entity&&entity.isInstallAvailable()&&!entity.isQueue()&&entity.isDisabled()&&{id:entity.id})}(x=>x)+"";""+(x=>x);
```

## prints {"mode":"copy"}: code

```
function f() {
  const appEntities = getAppEntities(loadObject).filter(
    entity => entity && entity.isInstallAvailable() && !entity.isQueue() && entity.isDisabled()
  )
}

function f2() {
  const appEntities = getAppEntities(loadObject).map(
    entity => entity && entity.isInstallAvailable() && !entity.isQueue() && entity.isDisabled() && {
      id: entity.id
    }
  )
}

((x) => x) + '';
'' + ((x) => x);

```
