## blanks: code

```
;                                                
import { Router } from "express";

;                      
            
              
                
 

;                                                                       

const users                    = new Map();

export class UserService                            {
	;                cache = new Map               ();
	;         static instances = 0;

	constructor(private_         ) {
		UserService.instances++;
	}

	async find(id        )                             {
		return this.cache.get(id) ?? (users.get(id)                     );
	}

	;                       
	;                                           
	save(user       , overwrite = false)       {
		if (overwrite || !this.cache.has(user.id)) this.cache.set(user.id, user);
	}
}

export const handler                = async (req, res) => {
	const id = Number(req.params .id);
	const user = await new UserService().find(id);
	res.json(user                           );
};

export function route(router         = Router())         {
	router.get("/users/:id", (req         , res          )       => {
		void handler(req, res);
	});
	return router;
}

```

## tokenizes: tokens

```
;[0,1] import[50,56] {[57,58] name[59,65] }[66,67] name[68,72] string[73,82|74,81]="express" ;[82,83] ;[85,86] ;[157,158] const[231,236] name[237,242] =[262,263] new[264,267] name[268,271] ([271,272] )[272,273] ;[273,274] export[276,282] class[283,288] name[289,300] {[328,329] ;[331,332] name[348,353] =[354,355] new[356,359] name[360,363] ([378,379] )[379,380] ;[380,381] ;[383,384] name[393,399] name[400,409] =[410,411] num[412,413] ;[413,414] name[417,428] ([428,429] name[429,437] )[446,447] {[448,449] name[452,463] .[463,464] name[464,473] ++/--[473,475] ;[475,476] }[478,479] name[482,487] name[488,492] ([492,493] name[493,495] )[503,504] {[533,534] return[537,543] this[544,548] .[548,549] name[549,554] .[554,555] name[555,558] ([558,559] name[559,561] )[561,562] ??[563,565] ([566,567] name[567,572] .[572,573] name[573,576] ([576,577] name[577,579] )[579,580] )[601,602] ;[602,603] }[605,606] ;[609,610] ;[635,636] name[681,685] ([685,686] name[686,690] ,[697,698] name[699,708] =[709,710] false[711,716] )[716,717] {[724,725] if[728,730] ([731,732] name[732,741] ||[742,744] !/~[745,746] this[746,750] .[750,751] name[751,756] .[756,757] name[757,760] ([760,761] name[761,765] .[765,766] name[766,768] )[768,769] )[769,770] this[771,775] .[775,776] name[776,781] .[781,782] name[782,785] ([785,786] name[786,790] .[790,791] name[791,793] ,[793,794] name[795,799] )[799,800] ;[800,801] }[803,804] }[805,806] export[808,814] const[815,820] name[821,828] =[844,845] name[846,851] ([852,853] name[853,856] ,[856,857] name[858,861] )[861,862] =>[863,865] {[866,867] const[869,874] name[875,877] =[878,879] name[880,886] ([886,887] name[887,890] .[890,891] name[891,897] .[898,899] name[899,901] )[901,902] ;[902,903] const[905,910] name[911,915] =[916,917] name[918,923] new[924,927] name[928,939] ([939,940] )[940,941] .[941,942] name[942,946] ([946,947] name[947,949] )[949,950] ;[950,951] name[953,956] .[956,957] name[957,961] ([961,962] name[962,966] )[993,994] ;[994,995] }[996,997] ;[997,998] export[1000,1006] function[1007,1015] name[1016,1021] ([1021,1022] name[1022,1028] =[1037,1038] name[1039,1045] ([1045,1046] )[1046,1047] )[1047,1048] {[1057,1058] name[1060,1066] .[1066,1067] name[1067,1070] ([1070,1071] string[1071,1083|1072,1082]="/users/:id" ,[1083,1084] ([1085,1086] name[1086,1089] ,[1098,1099] name[1100,1103] )[1113,1114] =>[1121,1123] {[1124,1125] void[1128,1132] name[1133,1140] ([1140,1141] name[1141,1144] ,[1144,1145] name[1146,1149] )[1149,1150] ;[1150,1151] }[1153,1154] )[1154,1155] ;[1155,1156] return[1158,1164] name[1165,1171] ;[1171,1172] }[1173,1174] end=1175
```

## parses: tree

```
Program[0,1175] sourceType="module"
  body[0]: ImportDeclaration[50,83]
    specifiers: ImportSpecifier[59,65]
      imported: Identifier[59,65] name="Router"
      local: Identifier[59,65] name="Router"
    source: Literal[73,82] value="express" raw="\"express\""
  body[1]: VariableDeclaration[231,274] kind="const"
    declarations: VariableDeclarator[237,273]
      id: Identifier[237,242] name="users"
      init: NewExpression[264,273]
        callee: Identifier[268,271] name="Map"
  body[2]: ExportNamedDeclaration[276,806]
    declaration: ClassDeclaration[283,806]
      id: Identifier[289,300] name="UserService"
      body: ClassBody[328,806]
        body[0]: PropertyDefinition[348,381]
          key: Identifier[348,353] name="cache"
          value: NewExpression[356,380]
            callee: Identifier[360,363] name="Map"
        body[1]: PropertyDefinition[393,414] static
          key: Identifier[400,409] name="instances"
          value: Literal[412,413] value=0 raw="0"
        body[2]: MethodDefinition[417,479] kind="constructor"
          key: Identifier[417,428] name="constructor"
          value: FunctionExpression[428,479]
            params: Identifier[429,437] name="private_"
            body: BlockStatement[448,479]
              body: ExpressionStatement[452,476]
                expression: UpdateExpression[452,475] operator="++"
                  argument: MemberExpression[452,473]
                    object: Identifier[452,463] name="UserService"
                    property: Identifier[464,473] name="instances"
        body[3]: MethodDefinition[482,606] kind="method"
          key: Identifier[488,492] name="find"
          value: FunctionExpression[492,606] async
            params: Identifier[493,495] name="id"
            body: BlockStatement[533,606]
              body: ReturnStatement[537,603]
                argument: LogicalExpression[544,602] operator="??"
                  left: CallExpression[544,562]
                    callee: MemberExpression[544,558]
                      object: MemberExpression[544,554]
                        object: ThisExpression[544,548]
                        property: Identifier[549,554] name="cache"
                      property: Identifier[555,558] name="get"
                    arguments: Identifier[559,561] name="id"
                  right: CallExpression[567,580]
                    callee: MemberExpression[567,576]
                      object: Identifier[567,572] name="users"
                      property: Identifier[573,576] name="get"
                    arguments: Identifier[577,579] name="id"
        body[4]: MethodDefinition[681,804] kind="method"
          key: Identifier[681,685] name="save"
          value: FunctionExpression[685,804]
            params[0]: Identifier[686,690] name="user"
            params[1]: AssignmentPattern[699,716]
              left: Identifier[699,708] name="overwrite"
              right: Literal[711,716] value=false raw="false"
            body: BlockStatement[724,804]
              body: IfStatement[728,801]
                test: LogicalExpression[732,769] operator="||"
                  left: Identifier[732,741] name="overwrite"
                  right: UnaryExpression[745,769] prefix operator="!"
                    argument: CallExpression[746,769]
                      callee: MemberExpression[746,760]
                        object: MemberExpression[746,756]
                          object: ThisExpression[746,750]
                          property: Identifier[751,756] name="cache"
                        property: Identifier[757,760] name="has"
                      arguments: MemberExpression[761,768]
                        object: Identifier[761,765] name="user"
                        property: Identifier[766,768] name="id"
                consequent: ExpressionStatement[771,801]
                  expression: CallExpression[771,800]
                    callee: MemberExpression[771,785]
                      object: MemberExpression[771,781]
                        object: ThisExpression[771,775]
                        property: Identifier[776,781] name="cache"
                      property: Identifier[782,785] name="set"
                    arguments[0]: MemberExpression[786,793]
                      object: Identifier[786,790] name="user"
                      property: Identifier[791,793] name="id"
                    arguments[1]: Identifier[795,799] name="user"
  body[3]: ExportNamedDeclaration[808,998]
    declaration: VariableDeclaration[815,998] kind="const"
      declarations: VariableDeclarator[821,997]
        id: Identifier[821,828] name="handler"
        init: ArrowFunctionExpression[846,997] async
          params[0]: Identifier[853,856] name="req"
          params[1]: Identifier[858,861] name="res"
          body: BlockStatement[866,997]
            body[0]: VariableDeclaration[869,903] kind="const"
              declarations: VariableDeclarator[875,902]
                id: Identifier[875,877] name="id"
                init: CallExpression[880,902]
                  callee: Identifier[880,886] name="Number"
                  arguments: MemberExpression[887,901]
                    object: MemberExpression[887,897]
                      object: Identifier[887,890] name="req"
                      property: Identifier[891,897] name="params"
                    property: Identifier[899,901] name="id"
            body[1]: VariableDeclaration[905,951] kind="const"
              declarations: VariableDeclarator[911,950]
                id: Identifier[911,915] name="user"
                init: AwaitExpression[918,950]
                  argument: CallExpression[924,950]
                    callee: MemberExpression[924,946]
                      object: NewExpression[924,941]
                        callee: Identifier[928,939] name="UserService"
                      property: Identifier[942,946] name="find"
                    arguments: Identifier[947,949] name="id"
            body[2]: ExpressionStatement[953,995]
              expression: CallExpression[953,994]
                callee: MemberExpression[953,961]
                  object: Identifier[953,956] name="res"
                  property: Identifier[957,961] name="json"
                arguments: Identifier[962,966] name="user"
  body[4]: ExportNamedDeclaration[1000,1174]
    declaration: FunctionDeclaration[1007,1174]
      id: Identifier[1016,1021] name="route"
      params: AssignmentPattern[1022,1047]
        left: Identifier[1022,1028] name="router"
        right: CallExpression[1039,1047]
          callee: Identifier[1039,1045] name="Router"
      body: BlockStatement[1057,1174]
        body[0]: ExpressionStatement[1060,1156]
          expression: CallExpression[1060,1155]
            callee: MemberExpression[1060,1070]
              object: Identifier[1060,1066] name="router"
              property: Identifier[1067,1070] name="get"
            arguments[0]: Literal[1071,1083] value="/users/:id" raw="\"/users/:id\""
            arguments[1]: ArrowFunctionExpression[1085,1154]
              params[0]: Identifier[1086,1089] name="req"
              params[1]: Identifier[1100,1103] name="res"
              body: BlockStatement[1124,1154]
                body: ExpressionStatement[1128,1151]
                  expression: UnaryExpression[1128,1150] prefix operator="void"
                    argument: CallExpression[1133,1150]
                      callee: Identifier[1133,1140] name="handler"
                      arguments[0]: Identifier[1141,1144] name="req"
                      arguments[1]: Identifier[1146,1149] name="res"
        body[1]: ReturnStatement[1158,1172]
          argument: Identifier[1165,1171] name="router"
```

## prints {"mode":"beautify"}: code

```
import { Router } from "express";

const users = new Map();

export class UserService {
  cache=new Map();
  static instances=0;
  constructor(private_) {
    UserService.instances++;
  }
  async find(id) {
    return this.cache.get(id) ?? users.get(id);
  }
  save(user, overwrite = false) {
    if (overwrite || !this.cache.has(user.id)) this.cache.set(user.id, user);
  }
}

export const handler = async (req, res) => {
  const id = Number(req.params.id);
  const user = await (new UserService()).find(id);
  res.json(user);
};

export function route(router = Router()) {
  router.get("/users/:id", (req, res) => {
    void handler(req, res);
  });
  return router;
}
```

## prints {"mode":"minify"}: code

```
import{Router}from"express";const users=new Map;export class UserService{cache=new Map;static instances=0;constructor(private_){UserService.instances++}async find(id){return this.cache.get(id)??users.get(id)}save(user,overwrite=false){if(overwrite||!this.cache.has(user.id))this.cache.set(user.id,user)}}export const handler=async(req,res)=>{const id=Number(req.params.id);const user=await(new UserService).find(id);res.json(user)};export function route(router=Router()){router.get("/users/:id",(req,res)=>{void handler(req,res)});return router}
```

## prints {"mode":"copy"}: code

```
;                                                
import { Router } from "express";

;                      
            
              
                
 

;                                                                       

const users                    = new Map();

export class UserService                            {
	;                cache = new Map               ();
	;         static instances = 0;

	constructor(private_         ) {
		UserService.instances++;
	}

	async find(id        )                             {
		return this.cache.get(id) ?? (users.get(id)                     );
	}

	;                       
	;                                           
	save(user       , overwrite = false)       {
		if (overwrite || !this.cache.has(user.id)) this.cache.set(user.id, user);
	}
}

export const handler                = async (req, res) => {
	const id = Number(req.params .id);
	const user = await new UserService().find(id);
	res.json(user                           );
};

export function route(router         = Router())         {
	router.get("/users/:id", (req         , res          )       => {
		void handler(req, res);
	});
	return router;
}

```

## writes TypeScript's nodes: tree

```
Program[0,1175] sourceType="module"
  body[0]: ImportDeclaration[0,49] importKind="type"
    specifiers[0]: ImportSpecifier[14,21] importKind="value"
      imported: Identifier[14,21] name="Request"
      local: Identifier[14,21] name="Request"
    specifiers[1]: ImportSpecifier[23,31] importKind="value"
      imported: Identifier[23,31] name="Response"
      local: Identifier[23,31] name="Response"
    source: Literal[39,48] value="express" raw="\"express\""
  body[1]: ImportDeclaration[50,83] importKind="value"
    specifiers: ImportSpecifier[59,65] importKind="value"
      imported: Identifier[59,65] name="Router"
      local: Identifier[59,65] name="Router"
    source: Literal[73,82] value="express" raw="\"express\""
  body[2]: ExportNamedDeclaration[85,155] exportKind="type"
    declaration: TSInterfaceDeclaration[92,155]
      id: Identifier[102,106] name="User"
      body: TSInterfaceBody[107,155]
        body[0]: TSPropertySignature[110,121]
          key: Identifier[110,112] name="id"
          typeAnnotation: TSTypeAnnotation[112,120]
            typeAnnotation: TSNumberKeyword[114,120]
        body[1]: TSPropertySignature[123,136]
          key: Identifier[123,127] name="name"
          typeAnnotation: TSTypeAnnotation[127,135]
            typeAnnotation: TSStringKeyword[129,135]
        body[2]: TSPropertySignature[138,153] optional
          key: Identifier[138,143] name="email"
          typeAnnotation: TSTypeAnnotation[144,152]
            typeAnnotation: TSStringKeyword[146,152]
  body[3]: TSTypeAliasDeclaration[157,229]
    id: Identifier[162,169] name="Handler"
    typeParameters: TSTypeParameterDeclaration[169,182]
      params: TSTypeParameter[170,181]
        name: Identifier[170,171] name="T"
        default: TSUnknownKeyword[174,181]
    typeAnnotation: TSFunctionType[185,228]
      params[0]: Identifier[186,198] name="req"
        typeAnnotation: TSTypeAnnotation[189,198]
          typeAnnotation: TSTypeReference[191,198]
            typeName: Identifier[191,198] name="Request"
      params[1]: Identifier[200,213] name="res"
        typeAnnotation: TSTypeAnnotation[203,213]
          typeAnnotation: TSTypeReference[205,213]
            typeName: Identifier[205,213] name="Response"
      returnType: TSTypeAnnotation[215,228]
        typeAnnotation: TSTypeReference[218,228]
          typeName: Identifier[218,225] name="Promise"
          typeArguments: TSTypeParameterInstantiation[225,228]
            params: TSTypeReference[226,227]
              typeName: Identifier[226,227] name="T"
  body[4]: VariableDeclaration[231,274] kind="const"
    declarations: VariableDeclarator[237,273]
      id: Identifier[237,261] name="users"
        typeAnnotation: TSTypeAnnotation[242,261]
          typeAnnotation: TSTypeReference[244,261]
            typeName: Identifier[244,247] name="Map"
            typeArguments: TSTypeParameterInstantiation[247,261]
              params[0]: TSNumberKeyword[248,254]
              params[1]: TSTypeReference[256,260]
                typeName: Identifier[256,260] name="User"
      init: NewExpression[264,273]
        callee: Identifier[268,271] name="Map"
  body[5]: ExportNamedDeclaration[276,806] exportKind="value"
    declaration: ClassDeclaration[283,806]
      id: Identifier[289,300] name="UserService"
      typeParameters: TSTypeParameterDeclaration[300,327]
        params: TSTypeParameter[301,326]
          name: Identifier[301,306] name="TUser"
          constraint: TSTypeReference[315,319]
            typeName: Identifier[315,319] name="User"
          default: TSTypeReference[322,326]
            typeName: Identifier[322,326] name="User"
      body: ClassBody[328,806]
        body[0]: PropertyDefinition[331,381] readonly accessibility="private"
          key: Identifier[348,353] name="cache"
          value: NewExpression[356,380]
            callee: Identifier[360,363] name="Map"
            typeArguments: TSTypeParameterInstantiation[363,378]
              params[0]: TSNumberKeyword[364,370]
              params[1]: TSTypeReference[372,377]
                typeName: Identifier[372,377] name="TUser"
        body[1]: PropertyDefinition[383,414] static accessibility="protected"
          key: Identifier[400,409] name="instances"
          value: Literal[412,413] value=0 raw="0"
        body[2]: MethodDefinition[417,479] kind="constructor"
          key: Identifier[417,428] name="constructor"
          value: FunctionExpression[428,479]
            params: Identifier[429,446] name="private_" optional
              typeAnnotation: TSTypeAnnotation[438,446]
                typeAnnotation: TSStringKeyword[440,446]
            body: BlockStatement[448,479]
              body: ExpressionStatement[452,476]
                expression: UpdateExpression[452,475] operator="++"
                  argument: MemberExpression[452,473]
                    object: Identifier[452,463] name="UserService"
                    property: Identifier[464,473] name="instances"
        body[3]: MethodDefinition[482,606] kind="method"
          key: Identifier[488,492] name="find"
          value: FunctionExpression[492,606] async
            params: Identifier[493,503] name="id"
              typeAnnotation: TSTypeAnnotation[495,503]
                typeAnnotation: TSNumberKeyword[497,503]
            returnType: TSTypeAnnotation[504,532]
              typeAnnotation: TSTypeReference[506,532]
                typeName: Identifier[506,513] name="Promise"
                typeArguments: TSTypeParameterInstantiation[513,532]
                  params: TSUnionType[514,531]
                    types[0]: TSTypeReference[514,519]
                      typeName: Identifier[514,519] name="TUser"
                    types[1]: TSUndefinedKeyword[522,531]
            body: BlockStatement[533,606]
              body: ReturnStatement[537,603]
                argument: LogicalExpression[544,602] operator="??"
                  left: CallExpression[544,562]
                    callee: MemberExpression[544,558]
                      object: MemberExpression[544,554]
                        object: ThisExpression[544,548]
                        property: Identifier[549,554] name="cache"
                      property: Identifier[555,558] name="get"
                    arguments: Identifier[559,561] name="id"
                  right: TSAsExpression[567,601]
                    expression: CallExpression[567,580]
                      callee: MemberExpression[567,576]
                        object: Identifier[567,572] name="users"
                        property: Identifier[573,576] name="get"
                      arguments: Identifier[577,579] name="id"
                    typeAnnotation: TSUnionType[584,601]
                      types[0]: TSTypeReference[584,589]
                        typeName: Identifier[584,589] name="TUser"
                      types[1]: TSUndefinedKeyword[592,601]
        body[4]: MethodDefinition[609,633] kind="method"
          key: Identifier[609,613] name="save"
          value: TSEmptyBodyFunctionExpression[613,633]
            params: Identifier[614,625] name="user"
              typeAnnotation: TSTypeAnnotation[618,625]
                typeAnnotation: TSTypeReference[620,625]
                  typeName: Identifier[620,625] name="TUser"
            returnType: TSTypeAnnotation[626,632]
              typeAnnotation: TSVoidKeyword[628,632]
        body[5]: MethodDefinition[635,679] kind="method"
          key: Identifier[635,639] name="save"
          value: TSEmptyBodyFunctionExpression[639,679]
            params[0]: Identifier[640,651] name="user"
              typeAnnotation: TSTypeAnnotation[644,651]
                typeAnnotation: TSTypeReference[646,651]
                  typeName: Identifier[646,651] name="TUser"
            params[1]: Identifier[653,671] name="overwrite"
              typeAnnotation: TSTypeAnnotation[662,671]
                typeAnnotation: TSBooleanKeyword[664,671]
            returnType: TSTypeAnnotation[672,678]
              typeAnnotation: TSVoidKeyword[674,678]
        body[6]: MethodDefinition[681,804] kind="method"
          key: Identifier[681,685] name="save"
          value: FunctionExpression[685,804]
            params[0]: Identifier[686,697] name="user"
              typeAnnotation: TSTypeAnnotation[690,697]
                typeAnnotation: TSTypeReference[692,697]
                  typeName: Identifier[692,697] name="TUser"
            params[1]: AssignmentPattern[699,716]
              left: Identifier[699,708] name="overwrite"
              right: Literal[711,716] value=false raw="false"
            returnType: TSTypeAnnotation[717,723]
              typeAnnotation: TSVoidKeyword[719,723]
            body: BlockStatement[724,804]
              body: IfStatement[728,801]
                test: LogicalExpression[732,769] operator="||"
                  left: Identifier[732,741] name="overwrite"
                  right: UnaryExpression[745,769] prefix operator="!"
                    argument: CallExpression[746,769]
                      callee: MemberExpression[746,760]
                        object: MemberExpression[746,756]
                          object: ThisExpression[746,750]
                          property: Identifier[751,756] name="cache"
                        property: Identifier[757,760] name="has"
                      arguments: MemberExpression[761,768]
                        object: Identifier[761,765] name="user"
                        property: Identifier[766,768] name="id"
                consequent: ExpressionStatement[771,801]
                  expression: CallExpression[771,800]
                    callee: MemberExpression[771,785]
                      object: MemberExpression[771,781]
                        object: ThisExpression[771,775]
                        property: Identifier[776,781] name="cache"
                      property: Identifier[782,785] name="set"
                    arguments[0]: MemberExpression[786,793]
                      object: Identifier[786,790] name="user"
                      property: Identifier[791,793] name="id"
                    arguments[1]: Identifier[795,799] name="user"
  body[6]: ExportNamedDeclaration[808,998] exportKind="value"
    declaration: VariableDeclaration[815,998] kind="const"
      declarations: VariableDeclarator[821,997]
        id: Identifier[821,843] name="handler"
          typeAnnotation: TSTypeAnnotation[828,843]
            typeAnnotation: TSTypeReference[830,843]
              typeName: Identifier[830,837] name="Handler"
              typeArguments: TSTypeParameterInstantiation[837,843]
                params: TSVoidKeyword[838,842]
        init: ArrowFunctionExpression[846,997] async
          params[0]: Identifier[853,856] name="req"
          params[1]: Identifier[858,861] name="res"
          body: BlockStatement[866,997]
            body[0]: VariableDeclaration[869,903] kind="const"
              declarations: VariableDeclarator[875,902]
                id: Identifier[875,877] name="id"
                init: CallExpression[880,902]
                  callee: Identifier[880,886] name="Number"
                  arguments: MemberExpression[887,901]
                    object: TSNonNullExpression[887,898]
                      expression: MemberExpression[887,897]
                        object: Identifier[887,890] name="req"
                        property: Identifier[891,897] name="params"
                    property: Identifier[899,901] name="id"
            body[1]: VariableDeclaration[905,951] kind="const"
              declarations: VariableDeclarator[911,950]
                id: Identifier[911,915] name="user"
                init: AwaitExpression[918,950]
                  argument: CallExpression[924,950]
                    callee: MemberExpression[924,946]
                      object: NewExpression[924,941]
                        callee: Identifier[928,939] name="UserService"
                      property: Identifier[942,946] name="find"
                    arguments: Identifier[947,949] name="id"
            body[2]: ExpressionStatement[953,995]
              expression: CallExpression[953,994]
                callee: MemberExpression[953,961]
                  object: Identifier[953,956] name="res"
                  property: Identifier[957,961] name="json"
                arguments: TSSatisfiesExpression[962,993]
                  expression: Identifier[962,966] name="user"
                  typeAnnotation: TSUnionType[977,993]
                    types[0]: TSTypeReference[977,981]
                      typeName: Identifier[977,981] name="User"
                    types[1]: TSUndefinedKeyword[984,993]
  body[7]: ExportNamedDeclaration[1000,1174] exportKind="value"
    declaration: FunctionDeclaration[1007,1174]
      id: Identifier[1016,1021] name="route"
      params: AssignmentPattern[1022,1047]
        left: Identifier[1022,1036] name="router"
          typeAnnotation: TSTypeAnnotation[1028,1036]
            typeAnnotation: TSTypeReference[1030,1036]
              typeName: Identifier[1030,1036] name="Router"
        right: CallExpression[1039,1047]
          callee: Identifier[1039,1045] name="Router"
      returnType: TSTypeAnnotation[1048,1056]
        typeAnnotation: TSTypeReference[1050,1056]
          typeName: Identifier[1050,1056] name="Router"
      body: BlockStatement[1057,1174]
        body[0]: ExpressionStatement[1060,1156]
          expression: CallExpression[1060,1155]
            callee: MemberExpression[1060,1070]
              object: Identifier[1060,1066] name="router"
              property: Identifier[1067,1070] name="get"
            arguments[0]: Literal[1071,1083] value="/users/:id" raw="\"/users/:id\""
            arguments[1]: ArrowFunctionExpression[1085,1154]
              params[0]: Identifier[1086,1098] name="req"
                typeAnnotation: TSTypeAnnotation[1089,1098]
                  typeAnnotation: TSTypeReference[1091,1098]
                    typeName: Identifier[1091,1098] name="Request"
              params[1]: Identifier[1100,1113] name="res"
                typeAnnotation: TSTypeAnnotation[1103,1113]
                  typeAnnotation: TSTypeReference[1105,1113]
                    typeName: Identifier[1105,1113] name="Response"
              returnType: TSTypeAnnotation[1114,1120]
                typeAnnotation: TSVoidKeyword[1116,1120]
              body: BlockStatement[1124,1154]
                body: ExpressionStatement[1128,1151]
                  expression: UnaryExpression[1128,1150] prefix operator="void"
                    argument: CallExpression[1133,1150]
                      callee: Identifier[1133,1140] name="handler"
                      arguments[0]: Identifier[1141,1144] name="req"
                      arguments[1]: Identifier[1146,1149] name="res"
        body[1]: ReturnStatement[1158,1172]
          argument: Identifier[1165,1171] name="router"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
import type { Request, Response } from "express";
import { Router } from "express";

export interface User {
  id: number;
  name: string;
  email?: string;
}

type Handler<T = unknown> = (req: Request, res: Response) => Promise<T>;

const users: Map<number, User> = new Map();

export class UserService<TUser extends User = User> {
  private readonly cache = new Map<number, TUser>();
  protected static instances = 0;
  constructor(private_?: string) {
    UserService.instances++;
  }
  async find(id: number): Promise<TUser | undefined> {
    return this.cache.get(id) ?? (users.get(id) as TUser | undefined);
  }
  save(user: TUser): void;
  save(user: TUser, overwrite: boolean): void;
  save(user: TUser, overwrite = false): void {
    if (overwrite || !this.cache.has(user.id)) this.cache.set(user.id, user);
  }
}

export const handler: Handler<void> = async (req, res) => {
  const id = Number(req.params!.id);
  const user = await (new UserService()).find(id);
  res.json(user satisfies User | undefined);
};

export function route(router: Router = Router()): Router {
  router.get("/users/:id", (req: Request, res: Response): void => {
    void handler(req, res);
  });
  return router;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
import type{Request,Response}from"express";import{Router}from"express";export interface User{id:number;name:string;email?:string}type Handler<T=unknown>=(req:Request,res:Response)=>Promise<T>;const users:Map<number,User>=new Map;export class UserService<TUser extends User=User>{private readonly cache=new Map<number,TUser>();protected static instances=0;constructor(private_?:string){UserService.instances++}async find(id:number):Promise<TUser|undefined>{return this.cache.get(id)??(users.get(id)as TUser|undefined)}save(user:TUser):void;save(user:TUser,overwrite:boolean):void;save(user:TUser,overwrite=false):void{if(overwrite||!this.cache.has(user.id))this.cache.set(user.id,user)}}export const handler:Handler<void>=async(req,res)=>{const id=Number(req.params!.id);const user=await(new UserService).find(id);res.json(user satisfies User|undefined)};export function route(router:Router=Router()):Router{router.get("/users/:id",(req:Request,res:Response):void=>{void handler(req,res)});return router}
```
