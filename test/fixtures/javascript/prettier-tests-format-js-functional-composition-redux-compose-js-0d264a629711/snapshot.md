## tokenizes: tokens

```
import[0,6] {[7,8] name[9,20] ,[20,21] name[22,37] ,[37,38] name[39,46] }[47,48] name[49,53] string[54,61|55,60]="redux" ;[61,62] import[63,69] name[70,75] name[76,80] string[81,94|82,93]="redux-thunk" ;[94,95] import[96,102] name[103,111] name[112,116] string[117,140|118,139]="./containers/DevTools" ;[140,141] import[142,148] name[149,156] name[157,161] string[162,175|163,174]="../reducers" ;[175,176] const[178,183] name[184,189] =[190,191] name[192,203] ([203,204] name[207,214] ,[214,215] name[218,225] ([225,226] name[231,246] ([246,247] name[247,252] )[252,253] ,[253,254] name[259,267] .[267,268] name[268,278] ([278,279] )[279,280] )[283,284] )[285,286] end=288
```

## parses: tree

```
Program[0,288] sourceType="module"
  body[0]: ImportDeclaration[0,62]
    specifiers[0]: ImportSpecifier[9,20]
      imported: Identifier[9,20] name="createStore"
      local: Identifier[9,20] name="createStore"
    specifiers[1]: ImportSpecifier[22,37]
      imported: Identifier[22,37] name="applyMiddleware"
      local: Identifier[22,37] name="applyMiddleware"
    specifiers[2]: ImportSpecifier[39,46]
      imported: Identifier[39,46] name="compose"
      local: Identifier[39,46] name="compose"
    source: Literal[54,61] value="redux" raw="'redux'"
  body[1]: ImportDeclaration[63,95]
    specifiers: ImportDefaultSpecifier[70,75]
      local: Identifier[70,75] name="thunk"
    source: Literal[81,94] value="redux-thunk" raw="'redux-thunk'"
  body[2]: ImportDeclaration[96,141]
    specifiers: ImportDefaultSpecifier[103,111]
      local: Identifier[103,111] name="DevTools"
    source: Literal[117,140] value="./containers/DevTools" raw="'./containers/DevTools'"
  body[3]: ImportDeclaration[142,176]
    specifiers: ImportDefaultSpecifier[149,156]
      local: Identifier[149,156] name="reducer"
    source: Literal[162,175] value="../reducers" raw="'../reducers'"
  body[4]: VariableDeclaration[178,286] kind="const"
    declarations: VariableDeclarator[184,286]
      id: Identifier[184,189] name="store"
      init: CallExpression[192,286]
        callee: Identifier[192,203] name="createStore"
        arguments[0]: Identifier[207,214] name="reducer"
        arguments[1]: CallExpression[218,284]
          callee: Identifier[218,225] name="compose"
          arguments[0]: CallExpression[231,253]
            callee: Identifier[231,246] name="applyMiddleware"
            arguments: Identifier[247,252] name="thunk"
          arguments[1]: CallExpression[259,280]
            callee: MemberExpression[259,278]
              object: Identifier[259,267] name="DevTools"
              property: Identifier[268,278] name="instrument"
```

## prints {"mode":"beautify"}: code

```
import { createStore, applyMiddleware, compose } from "redux";
import thunk from "redux-thunk";
import DevTools from "./containers/DevTools";
import reducer from "../reducers";

const store =
  createStore(reducer, compose(applyMiddleware(thunk), DevTools.instrument()));
```

## prints {"mode":"minify"}: code

```
import{createStore,applyMiddleware,compose}from"redux";import thunk from"redux-thunk";import DevTools from"./containers/DevTools";import reducer from"../reducers";const store=createStore(reducer,compose(applyMiddleware(thunk),DevTools.instrument()));
```

## prints {"mode":"copy"}: code

```
import { createStore, applyMiddleware, compose } from 'redux';
import thunk from 'redux-thunk';
import DevTools from './containers/DevTools';
import reducer from '../reducers';

const store = createStore(
  reducer,
  compose(
    applyMiddleware(thunk),
    DevTools.instrument()
  )
)


```
