## tokenizes: tokens

```
open[0,3|1,2] text[3,392] open[392,395|393,394] text[395,402] close[402,406|404,405] text[406,617] close[617,621|619,620] text[621,623] open[623,626|624,625] text[626,1015] attr[1018,1022|1024,1025|1023,1024|1025,1026]" open[1015,1027|1016,1017] open[1027,1030|1028,1029] text[1030,1037] close[1037,1041|1039,1040] close[1041,1045|1043,1044] text[1045,1256] close[1256,1260|1258,1259] text[1260,1261] end=1261
```

## parses: tree

```
Document[0,1261]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,621] name="p" name[1,2] content[3,617] startTag[0,3] endTag[617,621]
        childNodes[0]: Text[3,392] value="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce cursus massa vel augue \nvestibulum facilisis in porta turpis. Ut faucibus lectus sit amet urna consectetur dignissim.\nSam vitae neque quis ex dapibus faucibus at sed ligula. Nulla sit amet aliquet nibh.\nVestibulum at congue mi. Suspendisse vitae odio vitae massa hendrerit mattis sed eget dui.\nSed eu scelerisque neque. Donec "
        childNodes[1]: Element[392,406] name="b" name[393,394] content[395,402] startTag[392,395] endTag[402,406]
          childNodes: Text[395,402] value="maximus"
        childNodes[2]: Text[406,617] value=" rhoncus pellentesque. Aenean purus turpis, vehicula \neuismod ante vel, ultricies eleifend dui. Class aptent taciti sociosqu ad litora torquent per \nconubia nostra, per inceptos himenaeos. Donec in ornare velit."
      childNodes[1]: Text[621,623] value="\n\n"
      childNodes[2]: Element[623,1260] name="p" name[624,625] content[626,1256] startTag[623,626] endTag[1256,1260]
        childNodes[0]: Text[626,1015] value="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce cursus massa vel augue \nvestibulum facilisis in porta turpis. Ut faucibus lectus sit amet urna consectetur dignissim.\nSam vitae neque quis ex dapibus faucibus at sed ligula. Nulla sit amet aliquet nibh.\nVestibulum at congue mi. Suspendisse vitae odio vitae massa hendrerit mattis sed eget dui.\nSed eu scelerisque neque. Donec "
        childNodes[1]: Element[1015,1045] name="a" name[1016,1017] content[1027,1041] startTag[1015,1027] endTag[1041,1045]
          attributes: Attribute[1018,1026] name="href" value="#" name[1018,1022] value[1024,1025]
          childNodes: Element[1027,1041] name="b" name[1028,1029] content[1030,1037] startTag[1027,1030] endTag[1037,1041]
            childNodes: Text[1030,1037] value="maximus"
        childNodes[2]: Text[1045,1256] value=" rhoncus pellentesque. Aenean purus turpis, vehicula \neuismod ante vel, ultricies eleifend dui. Class aptent taciti sociosqu ad litora torquent per \nconubia nostra, per inceptos himenaeos. Donec in ornare velit."
      childNodes[3]: Text[1260,1261] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p
  >Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce cursus massa vel augue 
vestibulum facilisis in porta turpis. Ut faucibus lectus sit amet urna consectetur dignissim.
Sam vitae neque quis ex dapibus faucibus at sed ligula. Nulla sit amet aliquet nibh.
Vestibulum at congue mi. Suspendisse vitae odio vitae massa hendrerit mattis sed eget dui.
Sed eu scelerisque neque. Donec <b
    >maximus</b
  > rhoncus pellentesque. Aenean purus turpis, vehicula 
euismod ante vel, ultricies eleifend dui. Class aptent taciti sociosqu ad litora torquent per 
conubia nostra, per inceptos himenaeos. Donec in ornare velit.</p
>

<p
  >Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce cursus massa vel augue 
vestibulum facilisis in porta turpis. Ut faucibus lectus sit amet urna consectetur dignissim.
Sam vitae neque quis ex dapibus faucibus at sed ligula. Nulla sit amet aliquet nibh.
Vestibulum at congue mi. Suspendisse vitae odio vitae massa hendrerit mattis sed eget dui.
Sed eu scelerisque neque. Donec <a href="#"
    ><b>maximus</b></a
  > rhoncus pellentesque. Aenean purus turpis, vehicula 
euismod ante vel, ultricies eleifend dui. Class aptent taciti sociosqu ad litora torquent per 
conubia nostra, per inceptos himenaeos. Donec in ornare velit.</p
>

```

## prints {"mode":"minify"}: code

```
<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce cursus massa vel augue 
vestibulum facilisis in porta turpis. Ut faucibus lectus sit amet urna consectetur dignissim.
Sam vitae neque quis ex dapibus faucibus at sed ligula. Nulla sit amet aliquet nibh.
Vestibulum at congue mi. Suspendisse vitae odio vitae massa hendrerit mattis sed eget dui.
Sed eu scelerisque neque. Donec <b>maximus</b> rhoncus pellentesque. Aenean purus turpis, vehicula 
euismod ante vel, ultricies eleifend dui. Class aptent taciti sociosqu ad litora torquent per 
conubia nostra, per inceptos himenaeos. Donec in ornare velit.</p>

<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce cursus massa vel augue 
vestibulum facilisis in porta turpis. Ut faucibus lectus sit amet urna consectetur dignissim.
Sam vitae neque quis ex dapibus faucibus at sed ligula. Nulla sit amet aliquet nibh.
Vestibulum at congue mi. Suspendisse vitae odio vitae massa hendrerit mattis sed eget dui.
Sed eu scelerisque neque. Donec <a href=#><b>maximus</b></a> rhoncus pellentesque. Aenean purus turpis, vehicula 
euismod ante vel, ultricies eleifend dui. Class aptent taciti sociosqu ad litora torquent per 
conubia nostra, per inceptos himenaeos. Donec in ornare velit.</p>

```

## prints {"mode":"copy"}: code

```
<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce cursus massa vel augue 
vestibulum facilisis in porta turpis. Ut faucibus lectus sit amet urna consectetur dignissim.
Sam vitae neque quis ex dapibus faucibus at sed ligula. Nulla sit amet aliquet nibh.
Vestibulum at congue mi. Suspendisse vitae odio vitae massa hendrerit mattis sed eget dui.
Sed eu scelerisque neque. Donec <b>maximus</b> rhoncus pellentesque. Aenean purus turpis, vehicula 
euismod ante vel, ultricies eleifend dui. Class aptent taciti sociosqu ad litora torquent per 
conubia nostra, per inceptos himenaeos. Donec in ornare velit.</p>

<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce cursus massa vel augue 
vestibulum facilisis in porta turpis. Ut faucibus lectus sit amet urna consectetur dignissim.
Sam vitae neque quis ex dapibus faucibus at sed ligula. Nulla sit amet aliquet nibh.
Vestibulum at congue mi. Suspendisse vitae odio vitae massa hendrerit mattis sed eget dui.
Sed eu scelerisque neque. Donec <a href="#"><b>maximus</b></a> rhoncus pellentesque. Aenean purus turpis, vehicula 
euismod ante vel, ultricies eleifend dui. Class aptent taciti sociosqu ad litora torquent per 
conubia nostra, per inceptos himenaeos. Donec in ornare velit.</p>

```
