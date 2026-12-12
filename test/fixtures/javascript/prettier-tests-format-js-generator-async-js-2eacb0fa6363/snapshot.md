## tokenizes: tokens

```
comment[0,85|2,85|0,2]// const[87,92] name[93,94] =[95,96] name[97,102] function[103,111] *[112,113] ([114,115] name[115,121] ,[121,122] name[123,128] ,[128,129] name[130,134] )[134,135] {[136,137] for[140,143] name[144,149] ([150,151] const[151,156] name[157,162] name[163,165] name[166,172] )[172,173] {[174,175] name[180,185] name[186,191] function[192,200] ([201,202] )[202,203] {[204,205] const[212,217] name[218,221] =[222,223] name[224,229] name[230,237] ([237,238] name[238,243] .[243,244] name[244,251] .[251,252] name[252,261] ([261,262] )[262,263] ,[263,264] name[265,270] ,[270,271] name[272,276] )[276,277] return[284,290] {[291,292] name[301,304] ,[304,305] name[314,318] :[318,319] name[320,325] .[325,326] name[326,330] ,[330,331] name[340,346] :[346,347] name[348,354] .[354,355] name[355,364] ([364,365] name[365,370] .[370,371] name[371,378] .[378,379] name[379,383] )[383,384] ,[384,385] name[394,398] :[398,399] name[400,405] .[405,406] name[406,413] }[420,421] }[426,427] }[430,431] }[432,433] end=434
```

## parses: tree

```
Program[0,434] sourceType="module"
  body: VariableDeclaration[87,433] kind="const"
    declarations: VariableDeclarator[93,433]
      id: Identifier[93,94] name="f"
      init: FunctionExpression[97,433] generator async
        params[0]: Identifier[115,121] name="source"
        params[1]: Identifier[123,128] name="block"
        params[2]: Identifier[130,134] name="opts"
        body: BlockStatement[136,433]
          body: ForOfStatement[140,431] await
            left: VariableDeclaration[151,162] kind="const"
              declarations: VariableDeclarator[157,162]
                id: Identifier[157,162] name="entry"
            right: Identifier[166,172] name="source"
            body: BlockStatement[174,431]
              body: ExpressionStatement[180,427]
                expression: YieldExpression[180,427]
                  argument: FunctionExpression[186,427] async
                    body: BlockStatement[204,427]
                      body[0]: VariableDeclaration[212,277] kind="const"
                        declarations: VariableDeclarator[218,277]
                          id: Identifier[218,221] name="cid"
                          init: AwaitExpression[224,277]
                            argument: CallExpression[230,277]
                              callee: Identifier[230,237] name="persist"
                              arguments[0]: CallExpression[238,263]
                                callee: MemberExpression[238,261]
                                  object: MemberExpression[238,251]
                                    object: Identifier[238,243] name="entry"
                                    property: Identifier[244,251] name="content"
                                  property: Identifier[252,261] name="serialize"
                              arguments[1]: Identifier[265,270] name="block"
                              arguments[2]: Identifier[272,276] name="opts"
                      body[1]: ReturnStatement[284,421]
                        argument: ObjectExpression[291,421]
                          properties[0]: Property[301,304] shorthand kind="init"
                            key: Identifier[301,304] name="cid"
                            value: Identifier[301,304] name="cid"
                          properties[1]: Property[314,330] kind="init"
                            key: Identifier[314,318] name="path"
                            value: MemberExpression[320,330]
                              object: Identifier[320,325] name="entry"
                              property: Identifier[326,330] name="path"
                          properties[2]: Property[340,384] kind="init"
                            key: Identifier[340,346] name="unixfs"
                            value: CallExpression[348,384]
                              callee: MemberExpression[348,364]
                                object: Identifier[348,354] name="UnixFS"
                                property: Identifier[355,364] name="unmarshal"
                              arguments: MemberExpression[365,383]
                                object: MemberExpression[365,378]
                                  object: Identifier[365,370] name="entry"
                                  property: Identifier[371,378] name="content"
                                property: Identifier[379,383] name="Data"
                          properties[3]: Property[394,413] kind="init"
                            key: Identifier[394,398] name="node"
                            value: MemberExpression[400,413]
                              object: Identifier[400,405] name="entry"
                              property: Identifier[406,413] name="content"
```

## prints {"mode":"beautify"}: code

```
const f =
  async function*(source, block, opts) {
    for await (const entry of source) {
      yield async function() {
        const cid = await persist(entry.content.serialize(), block, opts);
        return {
          cid: cid,
          path: entry.path,
          unixfs: UnixFS.unmarshal(entry.content.Data),
          node: entry.content
        };
      };
    }
  };
```

## prints {"mode":"minify"}: code

```
const f=async function*(source,block,opts){for await(const entry of source){yield async function(){const cid=await persist(entry.content.serialize(),block,opts);return{cid:cid,path:entry.path,unixfs:UnixFS.unmarshal(entry.content.Data),node:entry.content}}}};
```

## prints {"mode":"copy"}: code

```
// https://github.com/meriyah/meriyah/commit/f21882c312284572ac6d7e7630c4a677d6caed92

const f = async function * (source, block, opts) {
  for await (const entry of source) {
    yield async function () {
      const cid = await persist(entry.content.serialize(), block, opts)
      return {
        cid,
        path: entry.path,
        unixfs: UnixFS.unmarshal(entry.content.Data),
        node: entry.content
      }
    }
  }
}

```
