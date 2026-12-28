## tokenizes: tokens

```
export[0,6] var[7,10] name[11,17] =[18,19] {[20,21] comment[26,94|28,94|26,28]// comment[99,135|101,135|99,101]// name[140,142] :[142,143] function[144,152] ([153,154] name[154,158] ,[158,159] name[160,168] ,[168,169] name[170,177] )[177,178] {[179,180] if[189,191] ([192,193] !/~[193,194] name[194,203] ([203,204] this[204,208] ,[208,209] string[210,214|211,213]="on" ,[214,215] name[216,220] ,[220,221] [[222,223] name[223,231] ,[231,232] name[233,240] ][240,241] )[241,242] ||[243,245] !/~[246,247] name[247,255] )[255,256] return[269,275] this[276,280] ;[280,281] this[290,294] .[294,295] name[295,302] ||[303,305] ([306,307] this[307,311] .[311,312] name[312,319] =[320,321] {[322,323] }[323,324] )[324,325] ;[325,326] var[335,338] name[339,345] =[346,347] this[348,352] .[352,353] name[353,360] [[360,361] name[361,365] ][365,366] ||[367,369] ([370,371] this[371,375] .[375,376] name[376,383] [[383,384] name[384,388] ][388,389] =[390,391] [[392,393] ][393,394] )[394,395] ;[395,396] name[405,411] .[411,412] name[412,416] ([416,417] {[417,418] name[431,439] :[439,440] name[441,449] ,[449,450] name[463,470] :[470,471] name[472,479] ,[479,480] name[493,496] :[496,497] name[498,505] ||[506,508] this[509,513] ,[513,514] }[523,524] )[524,525] ;[525,526] return[535,541] this[542,546] ;[546,547] }[552,553] ,[553,554] }[555,556] ;[556,557] end=558
```

## parses: tree

```
Program[0,558] sourceType="module"
  body: ExportNamedDeclaration[0,557]
    declaration: VariableDeclaration[7,557] kind="var"
      declarations: VariableDeclarator[11,556]
        id: Identifier[11,17] name="Events"
        init: ObjectExpression[20,556]
          properties: Property[140,553] kind="init"
            key: Identifier[140,142] name="on"
            value: FunctionExpression[144,553]
              params[0]: Identifier[154,158] name="name"
              params[1]: Identifier[160,168] name="callback"
              params[2]: Identifier[170,177] name="context"
              body: BlockStatement[179,553]
                body[0]: IfStatement[189,281]
                  test: LogicalExpression[193,255] operator="||"
                    left: UnaryExpression[193,242] prefix operator="!"
                      argument: CallExpression[194,242]
                        callee: Identifier[194,203] name="eventsApi"
                        arguments[0]: ThisExpression[204,208]
                        arguments[1]: Literal[210,214] value="on" raw="\"on\""
                        arguments[2]: Identifier[216,220] name="name"
                        arguments[3]: ArrayExpression[222,241]
                          elements[0]: Identifier[223,231] name="callback"
                          elements[1]: Identifier[233,240] name="context"
                    right: UnaryExpression[246,255] prefix operator="!"
                      argument: Identifier[247,255] name="callback"
                  consequent: ReturnStatement[269,281]
                    argument: ThisExpression[276,280]
                body[1]: ExpressionStatement[290,326]
                  expression: LogicalExpression[290,325] operator="||"
                    left: MemberExpression[290,302]
                      object: ThisExpression[290,294]
                      property: Identifier[295,302] name="_events"
                    right: AssignmentExpression[307,324] operator="="
                      left: MemberExpression[307,319]
                        object: ThisExpression[307,311]
                        property: Identifier[312,319] name="_events"
                      right: ObjectExpression[322,324]
                body[2]: VariableDeclaration[335,396] kind="var"
                  declarations: VariableDeclarator[339,395]
                    id: Identifier[339,345] name="events"
                    init: LogicalExpression[348,395] operator="||"
                      left: MemberExpression[348,366] computed
                        object: MemberExpression[348,360]
                          object: ThisExpression[348,352]
                          property: Identifier[353,360] name="_events"
                        property: Identifier[361,365] name="name"
                      right: AssignmentExpression[371,394] operator="="
                        left: MemberExpression[371,389] computed
                          object: MemberExpression[371,383]
                            object: ThisExpression[371,375]
                            property: Identifier[376,383] name="_events"
                          property: Identifier[384,388] name="name"
                        right: ArrayExpression[392,394]
                body[3]: ExpressionStatement[405,526]
                  expression: CallExpression[405,525]
                    callee: MemberExpression[405,416]
                      object: Identifier[405,411] name="events"
                      property: Identifier[412,416] name="push"
                    arguments: ObjectExpression[417,524]
                      properties[0]: Property[431,449] kind="init"
                        key: Identifier[431,439] name="callback"
                        value: Identifier[441,449] name="callback"
                      properties[1]: Property[463,479] kind="init"
                        key: Identifier[463,470] name="context"
                        value: Identifier[472,479] name="context"
                      properties[2]: Property[493,513] kind="init"
                        key: Identifier[493,496] name="ctx"
                        value: LogicalExpression[498,513] operator="||"
                          left: Identifier[498,505] name="context"
                          right: ThisExpression[509,513]
                body[4]: ReturnStatement[535,547]
                  argument: ThisExpression[542,546]
```

## prints {"mode":"beautify"}: code

```
export var Events = {
  on: function (name, callback, context) {
    if (
      !eventsApi(this, "on", name, [callback, context]) || !callback
    ) return this;
    this._events || (this._events = {});
    var events = this._events[name] || (this._events[name] = []);
    events.push({
      callback: callback,
      context: context,
      ctx: context || this,
    });
    return this;
  },
};
```

## prints {"mode":"minify"}: code

```
export var Events={on:function(name,callback,context){if(!eventsApi(this,"on",name,[callback,context])||!callback)return this;this._events||(this._events={});var events=this._events[name]||(this._events[name]=[]);events.push({callback:callback,context:context,ctx:context||this});return this}};
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":true,"module":true,"sourceType":"module","ecma":2020}: code

```
export var Events={on:function(t,e,s){return!eventsApi(this,`on`,t,[e,s])||!e||(this._events||(this._events={}),(this._events[t]||(this._events[t]=[])).push({callback:e,context:s,ctx:s||this})),this}};
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"sourceType":"module","ecma":2020}: code

```
export var Events={on:function(name,callback,context){return!eventsApi(this,`on`,name,[callback,context])||!callback||(this._events||(this._events={}),(this._events[name]||(this._events[name]=[])).push({callback,context,ctx:context||this})),this}};
```

## prints {"mode":"minify","compress":{"if_return":false},"mangle":false,"module":true,"sourceType":"module","ecma":2020}: code

```
export var Events={on:function(name,callback,context){return!eventsApi(this,`on`,name,[callback,context])||!callback||(this._events||(this._events={}),(this._events[name]||(this._events[name]=[])).push({callback,context,ctx:context||this})),this}};
```

## prints {"mode":"copy"}: code

```
export var Events = {
    // Bind an event to a `callback` function. Passing `"all"` will bind
    // the callback to all events fired.
    on: function (name, callback, context) {
        if (!eventsApi(this, "on", name, [callback, context]) || !callback)
            return this;
        this._events || (this._events = {});
        var events = this._events[name] || (this._events[name] = []);
        events.push({
            callback: callback,
            context: context,
            ctx: context || this,
        });
        return this;
    },
};

```
