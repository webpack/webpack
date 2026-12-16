## tokenizes: tokens

```
import[0,6] {[7,8] name[9,23] }[24,25] name[26,30] string[31,41|32,40]="reselect" ;[41,42] const[44,49] name[50,53] =[54,55] name[56,70] ([70,71] name[74,80] ,[80,81] name[84,94] ,[94,95] ([98,99] name[99,102] ,[102,103] name[104,111] )[111,112] =>[113,115] name[116,119] .[119,120] name[120,123] ([123,124] name[124,126] =>[127,129] name[130,137] [[137,138] name[138,140] ][140,141] )[141,142] )[143,144] ;[144,145] const[147,152] name[153,156] =[157,158] name[159,173] ([173,174] [[177,178] name[178,184] ,[184,185] name[186,196] ][196,197] ,[197,198] ([201,202] name[202,205] ,[205,206] name[207,214] )[214,215] =>[216,218] name[219,222] .[222,223] name[223,226] ([226,227] name[227,229] =>[230,232] name[233,240] [[240,241] name[241,243] ][243,244] )[244,245] )[246,247] ;[247,248] end=249
```

## parses: tree

```
Program[0,249] sourceType="module"
  body[0]: ImportDeclaration[0,42]
    specifiers: ImportSpecifier[9,23]
      imported: Identifier[9,23] name="createSelector"
      local: Identifier[9,23] name="createSelector"
    source: Literal[31,41] value="reselect" raw="'reselect'"
  body[1]: VariableDeclaration[44,145] kind="const"
    declarations: VariableDeclarator[50,144]
      id: Identifier[50,53] name="foo"
      init: CallExpression[56,144]
        callee: Identifier[56,70] name="createSelector"
        arguments[0]: Identifier[74,80] name="getIds"
        arguments[1]: Identifier[84,94] name="getObjects"
        arguments[2]: ArrowFunctionExpression[98,142] expression
          params[0]: Identifier[99,102] name="ids"
          params[1]: Identifier[104,111] name="objects"
          body: CallExpression[116,142]
            callee: MemberExpression[116,123]
              object: Identifier[116,119] name="ids"
              property: Identifier[120,123] name="map"
            arguments: ArrowFunctionExpression[124,141] expression
              params: Identifier[124,126] name="id"
              body: MemberExpression[130,141] computed
                object: Identifier[130,137] name="objects"
                property: Identifier[138,140] name="id"
  body[2]: VariableDeclaration[147,248] kind="const"
    declarations: VariableDeclarator[153,247]
      id: Identifier[153,156] name="bar"
      init: CallExpression[159,247]
        callee: Identifier[159,173] name="createSelector"
        arguments[0]: ArrayExpression[177,197]
          elements[0]: Identifier[178,184] name="getIds"
          elements[1]: Identifier[186,196] name="getObjects"
        arguments[1]: ArrowFunctionExpression[201,245] expression
          params[0]: Identifier[202,205] name="ids"
          params[1]: Identifier[207,214] name="objects"
          body: CallExpression[219,245]
            callee: MemberExpression[219,226]
              object: Identifier[219,222] name="ids"
              property: Identifier[223,226] name="map"
            arguments: ArrowFunctionExpression[227,244] expression
              params: Identifier[227,229] name="id"
              body: MemberExpression[233,244] computed
                object: Identifier[233,240] name="objects"
                property: Identifier[241,243] name="id"
```

## prints {"mode":"beautify"}: code

```
import { createSelector } from "reselect";

const foo =
  createSelector(
    getIds,
    getObjects,
    (ids, objects) => ids.map((id) => objects[id])
  );

const bar =
  createSelector(
    [getIds, getObjects],
    (ids, objects) => ids.map((id) => objects[id])
  );
```

## prints {"mode":"minify"}: code

```
import{createSelector}from"reselect";const foo=createSelector(getIds,getObjects,(ids,objects)=>ids.map(id=>objects[id]));const bar=createSelector([getIds,getObjects],(ids,objects)=>ids.map(id=>objects[id]));
```

## prints {"mode":"copy"}: code

```
import { createSelector } from 'reselect';

const foo = createSelector(
  getIds,
  getObjects,
  (ids, objects) => ids.map(id => objects[id])
);

const bar = createSelector(
  [getIds, getObjects],
  (ids, objects) => ids.map(id => objects[id])
);

```
