## tokenizes: tokens

```
comment[0,136|2,136|0,2]// export[137,143] default[144,151] ([152,153] name[153,159] )[159,160] =>[161,163] {[164,165] return[170,176] {[177,178] name[187,197] :[197,198] ([199,200] name[200,208] ,[208,209] name[210,216] )[216,217] =>[218,220] {[221,222] name[235,253] ([253,254] ([254,255] )[255,256] =>[257,259] {[260,261] name[278,284] .[284,285] name[285,288] .[288,289] name[289,296] ([296,297] name[297,299] =>[300,302] {[303,304] const[325,330] name[331,336] =[337,338] name[339,343] .[343,344] name[344,348] .[348,349] name[349,353] .[353,354] name[354,358] .[358,359] name[359,363] [[363,364] name[364,372] ][372,373] ?.[373,375] name[375,384] ([384,385] name[410,416] =>[417,419] name[420,426] .[426,427] name[427,429] ==/!=/===/!==[430,432] name[433,435] )[456,457] ;[457,458] const[479,484] name[485,491] =[492,493] name[494,498] .[498,499] name[499,503] .[503,504] name[504,508] .[508,509] name[509,513] .[513,514] name[514,518] [[518,519] name[519,527] ][527,528] .[528,529] name[529,538] ([538,539] name[564,570] =>[571,573] name[574,580] .[580,581] name[581,583] ==/!=/===/!==[584,586] name[587,589] )[610,611] ;[611,612] name[633,637] [[637,638] name[638,646] ][646,647] [[647,648] name[648,653] ][653,654] =[655,656] {[657,658] ...[683,686] name[686,690] [[690,691] name[691,699] ][699,700] [[700,701] name[701,706] ][706,707] ,[707,708] ...[733,736] name[736,742] .[742,743] name[743,747] ,[747,748] }[769,770] ;[770,771] }[788,789] )[789,790] ;[790,791] }[804,805] )[805,806] ;[806,807] return[820,826] name[827,843] .[843,844] name[844,854] ([854,855] name[855,863] ,[863,864] name[865,871] )[871,872] ;[872,873] }[882,883] ,[883,884] }[889,890] }[891,892] end=893
```

## parses: tree

```
Program[0,893] sourceType="module"
  body: ExportDefaultDeclaration[137,892]
    declaration: ArrowFunctionExpression[152,892]
      params: Identifier[153,159] name="params"
      body: BlockStatement[164,892]
        body: ReturnStatement[170,890]
          argument: ObjectExpression[177,890]
            properties: Property[187,883] kind="init"
              key: Identifier[187,197] name="updateMany"
              value: ArrowFunctionExpression[199,883]
                params[0]: Identifier[200,208] name="resource"
                params[1]: Identifier[210,216] name="params"
                body: BlockStatement[221,883]
                  body[0]: ExpressionStatement[235,807]
                    expression: CallExpression[235,806]
                      callee: Identifier[235,253] name="updateLocalStorage"
                      arguments: ArrowFunctionExpression[254,805]
                        body: BlockStatement[260,805]
                          body: ExpressionStatement[278,791]
                            expression: CallExpression[278,790]
                              callee: MemberExpression[278,296]
                                object: MemberExpression[278,288]
                                  object: Identifier[278,284] name="params"
                                  property: Identifier[285,288] name="ids"
                                property: Identifier[289,296] name="forEach"
                              arguments: ArrowFunctionExpression[297,789]
                                params: Identifier[297,299] name="id"
                                body: BlockStatement[303,789]
                                  body[0]: VariableDeclaration[325,458] kind="const"
                                    declarations: VariableDeclarator[331,457]
                                      id: Identifier[331,336] name="index"
                                      init: ChainExpression[339,457]
                                        expression: CallExpression[339,457]
                                          callee: MemberExpression[339,384] optional
                                            object: MemberExpression[339,373] computed
                                              object: MemberExpression[339,363]
                                                object: MemberExpression[339,358]
                                                  object: MemberExpression[339,353]
                                                    object: MemberExpression[339,348]
                                                      object: Identifier[339,343] name="data"
                                                      property: Identifier[344,348] name="data"
                                                    property: Identifier[349,353] name="data"
                                                  property: Identifier[354,358] name="data"
                                                property: Identifier[359,363] name="data"
                                              property: Identifier[364,372] name="resource"
                                            property: Identifier[375,384] name="findIndex"
                                          arguments: ArrowFunctionExpression[410,435] expression
                                            params: Identifier[410,416] name="record"
                                            body: BinaryExpression[420,435] operator="=="
                                              left: MemberExpression[420,429]
                                                object: Identifier[420,426] name="record"
                                                property: Identifier[427,429] name="id"
                                              right: Identifier[433,435] name="id"
                                  body[1]: VariableDeclaration[479,612] kind="const"
                                    declarations: VariableDeclarator[485,611]
                                      id: Identifier[485,491] name="index2"
                                      init: CallExpression[494,611]
                                        callee: MemberExpression[494,538]
                                          object: MemberExpression[494,528] computed
                                            object: MemberExpression[494,518]
                                              object: MemberExpression[494,513]
                                                object: MemberExpression[494,508]
                                                  object: MemberExpression[494,503]
                                                    object: Identifier[494,498] name="data"
                                                    property: Identifier[499,503] name="data"
                                                  property: Identifier[504,508] name="data"
                                                property: Identifier[509,513] name="data"
                                              property: Identifier[514,518] name="data"
                                            property: Identifier[519,527] name="resource"
                                          property: Identifier[529,538] name="findIndex"
                                        arguments: ArrowFunctionExpression[564,589] expression
                                          params: Identifier[564,570] name="record"
                                          body: BinaryExpression[574,589] operator="=="
                                            left: MemberExpression[574,583]
                                              object: Identifier[574,580] name="record"
                                              property: Identifier[581,583] name="id"
                                            right: Identifier[587,589] name="id"
                                  body[2]: ExpressionStatement[633,771]
                                    expression: AssignmentExpression[633,770] operator="="
                                      left: MemberExpression[633,654] computed
                                        object: MemberExpression[633,647] computed
                                          object: Identifier[633,637] name="data"
                                          property: Identifier[638,646] name="resource"
                                        property: Identifier[648,653] name="index"
                                      right: ObjectExpression[657,770]
                                        properties[0]: SpreadElement[683,707]
                                          argument: MemberExpression[686,707] computed
                                            object: MemberExpression[686,700] computed
                                              object: Identifier[686,690] name="data"
                                              property: Identifier[691,699] name="resource"
                                            property: Identifier[701,706] name="index"
                                        properties[1]: SpreadElement[733,747]
                                          argument: MemberExpression[736,747]
                                            object: Identifier[736,742] name="params"
                                            property: Identifier[743,747] name="data"
                  body[1]: ReturnStatement[820,873]
                    argument: CallExpression[827,872]
                      callee: MemberExpression[827,854]
                        object: Identifier[827,843] name="baseDataProvider"
                        property: Identifier[844,854] name="updateMany"
                      arguments[0]: Identifier[855,863] name="resource"
                      arguments[1]: Identifier[865,871] name="params"
```

## prints {"mode":"beautify"}: code

```
export default (params) => (
  {
    updateMany: (resource, params) => {
      updateLocalStorage(() => {
        params.ids.forEach((id) => {
          const index =
            data.data.data.data.data[resource]?.findIndex(
              (record) => record.id == id
            );
          const index2 =
            data.data.data.data.data[resource].findIndex(
              (record) => record.id == id
            );
          data[resource][index] = {
            ...data[resource][index],
            ...params.data,
          };
        });
      });
      return baseDataProvider.updateMany(resource, params);
    },
  }
);
```

## prints {"mode":"minify"}: code

```
export default params=>({updateMany:(resource,params)=>{updateLocalStorage(()=>{params.ids.forEach(id=>{const index=data.data.data.data.data[resource]?.findIndex(record=>record.id==id);const index2=data.data.data.data.data[resource].findIndex(record=>record.id==id);data[resource][index]={...data[resource][index],...params.data}})});return baseDataProvider.updateMany(resource,params)}});
```

## prints {"mode":"copy"}: code

```
// https://github.com/marmelab/react-admin/blob/8c1ddfeb4e011a94609d709c0f4f139fb5d480e8/packages/ra-data-localstorage/src/index.ts#L112
export default (params) => {
    return {
        updateMany: (resource, params) => {
            updateLocalStorage(() => {
                params.ids.forEach(id => {
                    const index = data.data.data.data.data[resource]?.findIndex(
                        record => record.id == id
                    );
                    const index2 = data.data.data.data.data[resource].findIndex(
                        record => record.id == id
                    );
                    data[resource][index] = {
                        ...data[resource][index],
                        ...params.data,
                    };
                });
            });
            return baseDataProvider.updateMany(resource, params);
        },
    }
}

```

## prints {"mode":"minify","compress":{},"mangle":true,"sourceType":"module","module":true}: code

```
export default a=>({updateMany:(a,d)=>(updateLocalStorage(()=>{d.ids.forEach(r=>{let e=data.data.data.data.data[a]?.findIndex(a=>a.id==r);data.data.data.data.data[a].findIndex(a=>a.id==r),data[a][e]={...data[a][e],...d.data}})}),baseDataProvider.updateMany(a,d))});
```
