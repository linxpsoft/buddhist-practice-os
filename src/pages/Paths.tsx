import { Check, ChevronRight, ShieldCheck, BookOpen, Play, ArrowRight, Compass, Heart, Moon } from 'lucide-react'
import type { Navigate } from '../nav'
import { paths, sixVirtues, fourFruits, type PathKey } from '../data/content'
import { PageHeader, SectionTitle, Card, Progress } from '../components/common'

export function RoutesPage({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <>
      <PageHeader kicker="修行体系 · 主线与宗派" title="佛门修行路线总图"
        desc="平台依三乘主线、汉传诸宗、禅净密修行、藏传密乘高阶分别建立修行体系、经典依据、课程体系和实践标准。各体系可分别选择，也可在共同的戒定慧基础上适当交叉学习。" />

      <SectionTitle>共同基础</SectionTitle>
      <div className="grid g2">
        <Card bodyClass="card-pad">
          <div className="page-kicker" style={{ marginBottom: 8 }}>第一阶段</div>
          <h3 style={{ fontFamily: 'var(--font-serif)', margin: '0 0 8px' }}>佛法基础</h3>
          <p style={{ color: 'var(--ink-2)', fontSize: 13, margin: 0 }}>皈依三宝 · 因果业力 · 四圣谛 · 三法印 · 戒定慧</p>
        </Card>
        <Card bodyClass="card-pad">
          <div className="page-kicker" style={{ marginBottom: 8 }}>第二阶段</div>
          <h3 style={{ fontFamily: 'var(--font-serif)', margin: '0 0 8px' }}>基础修持</h3>
          <p style={{ color: 'var(--ink-2)', fontSize: 13, margin: 0 }}>戒律训练 · 正念 · 禅定 · 观照 · 慈悲</p>
        </Card>
      </div>

      <SectionTitle>三乘主线 · 声闻 · 菩萨 · 金刚</SectionTitle>
      <div className="grid g4">
        {paths.filter(p => p.group === 'main').map((p, i) => (
          <div className="path-card" key={p.key} onClick={() => onNavigate(p.key)}>
            <div className="glyph">{p.glyph}</div>
            <div className="path-icon" style={{ background: p.bg, color: p.color }}>
              {[<BookOpen size={21} />, <Check size={21} />, <Play size={21} />, <ShieldCheck size={21} />][i]}
            </div>
            <div className="path-en">{p.en}</div>
            <h3>{p.name}</h3>
            <div className="path-slogan">{p.slogan}</div>
            <div className="path-desc">{p.desc}</div>
            <div className="path-foot">查看 {p.stages.length} 阶次第 <ArrowRight size={13} /></div>
          </div>
        ))}
      </div>

      <SectionTitle>汉传诸宗 · 天台 · 净土 · 法相 · 禅 · 华严</SectionTitle>
      <div className="grid g4">
        {paths.filter(p => p.group === 'school').map((p, i) => (
          <div className="path-card" key={p.key} onClick={() => onNavigate(p.key)}>
            <div className="glyph">{p.glyph}</div>
            <div className="path-icon" style={{ background: p.bg, color: p.color }}>
              {[<ShieldCheck size={21} />, <Check size={21} />, <BookOpen size={21} />, <Play size={21} />, <Compass size={21} />][i]}
            </div>
            <div className="path-en">{p.en}</div>
            <h3>{p.name}</h3>
            <div className="path-slogan">{p.slogan}</div>
            <div className="path-desc">{p.desc}</div>
            <div className="path-foot">查看 {p.stages.length} 阶次第 <ArrowRight size={13} /></div>
          </div>
        ))}
      </div>

      <SectionTitle>禅净密修行 · 心密 · 心中心</SectionTitle>
      <div className="grid g4">
        {paths.filter(p => p.group === 'syncretic').map((p, i) => (
          <div className="path-card" key={p.key} onClick={() => onNavigate(p.key)}>
            <div className="glyph">{p.glyph}</div>
            <div className="path-icon" style={{ background: p.bg, color: p.color }}>
              {[<Heart size={21} />][i]}
            </div>
            <div className="path-en">{p.en}</div>
            <h3>{p.name}</h3>
            <div className="path-slogan">{p.slogan}</div>
            <div className="path-desc">{p.desc}</div>
            <div className="path-foot">查看 {p.stages.length} 阶次第 <ArrowRight size={13} /></div>
          </div>
        ))}
      </div>

      <SectionTitle>藏传密乘高阶 · 中阴成就</SectionTitle>
      <div className="grid g4">
        {paths.filter(p => p.group === 'esoteric').map((p, i) => (
          <div className="path-card" key={p.key} onClick={() => onNavigate(p.key)}>
            <div className="glyph">{p.glyph}</div>
            <div className="path-icon" style={{ background: p.bg, color: p.color }}>
              {[<Moon size={21} />][i]}
            </div>
            <div className="path-en">{p.en}</div>
            <h3>{p.name}</h3>
            <div className="path-slogan">{p.slogan}</div>
            <div className="path-desc">{p.desc}</div>
            <div className="path-foot">查看 {p.stages.length} 阶次第 <ArrowRight size={13} /></div>
          </div>
        ))}
      </div>

      <SectionTitle>共同实践目标</SectionTitle>
      <Card bodyClass="card-pad">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', padding: '6px 0' }}>
          {['慈悲', '智慧', '解脱', '菩提', '利益众生'].map(t => <span className="tag tag-gold" key={t} style={{ fontSize: 13, padding: '7px 18px' }}>{t}</span>)}
        </div>
      </Card>

      <div className="disclaimer" style={{ marginTop: 20 }}>
        <ShieldCheck size={16} style={{ flex: '0 0 16px', marginTop: 2 }} />
        <span>这是平台的教学与课程导航图，不代表各路线与宗派具有完全相同的教义、证悟标准或必经次第。高阶修持、戒律判断、禅宗印证与密乘指导由具备相应资格的人类导师负责。</span>
      </div>
    </>
  )
}

/* ---------------- 路线详情通用组件 ---------------- */

const extraContent: Record<PathKey, () => JSX.Element> = {
  arhat: () => (
    <>
      <SectionTitle>核心修行模块</SectionTitle>
      <div className="grid g3">
        {[
          ['四念处', '身念处、受念处、心念处、法念处'],
          ['四正勤', '断恶、修善'],
          ['四神足', '欲、勤、心、观'],
          ['五根五力', '信、精进、念、定、慧'],
          ['七觉支', '念、择法、精进、喜、轻安、定、舍'],
          ['八正道', '正见至正定'],
        ].map(([t, d]) => (
          <Card key={t} bodyClass="card-pad">
            <h4 style={{ fontFamily: 'var(--font-serif)', margin: '0 0 5px', fontSize: 14 }}>{t}</h4>
            <p style={{ fontSize: 12, color: 'var(--ink-2)', margin: 0 }}>{d}</p>
          </Card>
        ))}
      </div>
      <SectionTitle>四果知识体系</SectionTitle>
      <Card bodyClass="">
        {fourFruits.map((f, i) => (
          <div className="practice-item" key={f.name}>
            <span className="tag tag-jade">{i + 1} 果</span>
            <div className="practice-main"><div className="practice-name">{f.name} <span style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 400 }}>{f.en}</span></div></div>
            <span style={{ fontSize: 12, color: 'var(--ink-2)' }}>{f.desc}</span>
          </div>
        ))}
      </Card>
      <div className="disclaimer" style={{ marginTop: 18 }}><ShieldCheck size={16} style={{ flex: '0 0 16px', marginTop: 2 }} />
        <span>平台提供四果的经典教义、历史解释与修行知识，但不能通过答题、打卡或 AI 算法判定用户证得某种果位。</span></div>
    </>
  ),
  bodhisattva: () => (
    <>
      <SectionTitle>六度修行工作台</SectionTitle>
      <div className="virtue-grid">
        {sixVirtues.map(v => (
          <div className="virtue-card" key={v.char}>
            <div className="vchar">{v.char}</div>
            <h4>{v.title}</h4>
            <p>{v.desc}</p>
            <div className="vbar"><Progress value={v.progress} gold /></div>
          </div>
        ))}
      </div>
      <SectionTitle>菩萨道专属功能</SectionTitle>
      <Card bodyClass="">
        <div className="grid g2" style={{ gap: 0 }}>
          {['每日菩提心发愿', '六度功课记录', '四摄法实践任务', '每日一善行动计划', '忏悔与回向', '菩萨戒学习', '十地经典课程', '众生利益实践日志'].map(t => (
            <div key={t} className="practice-item"><Check size={15} color="var(--gold)" /><span style={{ fontSize: 13 }}>{t}</span></div>
          ))}
        </div>
      </Card>
      <div className="disclaimer" style={{ marginTop: 18 }}><ShieldCheck size={16} style={{ flex: '0 0 16px', marginTop: 2 }} />
        <span>这里的十个阶段是平台课程组织方式。传统菩萨道还有资粮道、加行道、见道、修道、究竟道等不同次第，不能将其简单等同于六度和十地。</span></div>
    </>
  ),
  zen: () => (
    <>
      <SectionTitle>禅宗修行工具</SectionTitle>
      <div className="grid g3">
        {[
          { t: '坐禅系统', d: ['坐姿指导', '呼吸计时', '禅坐计时器', '禅修音乐与静音', '禅坐时间记录', '心得记录'] },
          { t: '观心系统', d: ['念头觉察日志', '情绪观察', '起心动念记录', '执着与分别观察', '无常观与无我观练习'] },
          { t: '参禅系统', d: ['话头资料库', '公案数据库', '祖师语录', '禅宗经典全文', '参究笔记', '线下禅师指导记录'] },
        ].map(m => (
          <Card key={m.t} bodyClass="card-pad">
            <h4 style={{ fontFamily: 'var(--font-serif)', margin: '0 0 12px', fontSize: 15 }}>{m.t}</h4>
            {m.d.map(x => <div key={x} style={{ fontSize: 12, color: 'var(--ink-2)', padding: '4px 0', display: 'flex', gap: 7 }}><Check size={13} color="var(--jade)" style={{ flex: '0 0 13px', marginTop: 3 }} />{x}</div>)}
          </Card>
        ))}
      </div>
      <div className="disclaimer" style={{ marginTop: 18 }}><ShieldCheck size={16} style={{ flex: '0 0 16px', marginTop: 2 }} />
        <span>AI 可以解释公案、整理参究笔记、提供经典对照，但不能替代禅师印证见性，更不能将短暂的特殊体验认定为开悟。</span></div>
    </>
  ),
  vajrayana: () => (
    <>
      <SectionTitle>金刚乘功能模块</SectionTitle>
      <div className="grid g2">
        {[
          { k: 'A', t: '前行工作台', d: ['四共加行课程', '皈依与发菩提心', '金刚萨埵修法学习', '曼扎供养理论', '上师瑜伽学习', '前行进度记录'] },
          { k: 'B', t: '本尊修持管理', d: ['本尊资料库', '本尊经典', '仪轨管理', '灌顶资格记录', '口传与教授记录', '日课安排'] },
          { k: 'C', t: '密乘传承管理', d: ['上师资料', '传承体系', '灌顶记录', '修持权限', '传承仪轨资料权限', '三昧耶学习与自我反省'] },
          { k: 'D', t: '高阶修行管理', d: ['生起次第课程', '圆满次第理论', '气脉明点教义', '大手印课程', '大圆满课程', '上师指导与修学记录'] },
        ].map(m => (
          <Card key={m.k} bodyClass="card-pad">
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 10 }}>
              <span className="tag tag-gold">{m.k}</span>
              <h4 style={{ fontFamily: 'var(--font-serif)', margin: 0, fontSize: 15 }}>{m.t}</h4>
            </div>
            <div className="grid g2" style={{ gap: 4 }}>
              {m.d.map(x => <div key={x} style={{ fontSize: 11, color: 'var(--ink-2)', display: 'flex', gap: 6 }}><Check size={12} color="var(--gold)" style={{ flex: '0 0 12px', marginTop: 3 }} />{x}</div>)}
            </div>
          </Card>
        ))}
      </div>
      <div className="disclaimer" style={{ marginTop: 18 }}><ShieldCheck size={16} style={{ flex: '0 0 16px', marginTop: 2 }} />
        <span>涉及灌顶、密续仪轨、气脉明点、拙火、闭关等高阶内容，平台只提供经授权的教学资料与进度管理，不由 AI 自行生成指导用户进行高风险身心操作的修法程序。</span></div>
    </>
  ),
  tiantai: () => (
    <>
      <SectionTitle>天台宗修学模块</SectionTitle>
      <div className="grid g3">
        {[
          { t: '教义体系', d: ['五时八教的判释', '三谛圆融：空、假、中', '一念三千的义理', '诸法实相', '迹门与本门'] },
          { t: '止观实践', d: ['小止观与坐禅法要', '调身、调息、调心', '十乘观法', '四种三昧', '六即佛的次第'] },
          { t: '经典研习', d: ['妙法莲华经', '法华玄义', '法华文句', '摩诃止观', '天台宗沿革'] },
        ].map(m => (
          <Card key={m.t} bodyClass="card-pad">
            <h4 style={{ fontFamily: 'var(--font-serif)', margin: '0 0 12px', fontSize: 15 }}>{m.t}</h4>
            {m.d.map(x => <div key={x} style={{ fontSize: 12, color: 'var(--ink-2)', padding: '4px 0', display: 'flex', gap: 7 }}><Check size={13} color="var(--jade)" style={{ flex: '0 0 13px', marginTop: 3 }} />{x}</div>)}
          </Card>
        ))}
      </div>
      <div className="disclaimer" style={{ marginTop: 18 }}><ShieldCheck size={16} style={{ flex: '0 0 16px', marginTop: 2 }} />
        <span>天台止观以《摩诃止观》为依归，十乘观法与四种三昧须在具德法师指导下逐步修学；平台提供的是教义梳理与课程导航，不替代师承传授。</span></div>
    </>
  ),
  pureland: () => (
    <>
      <SectionTitle>净土宗修学模块</SectionTitle>
      <div className="grid g3">
        {[
          { t: '信愿行资粮', d: ['信靠阿弥陀佛本愿', '发愿往生与回向', '称名念佛的方法', '定心与摄心工夫', '日常功课安排'] },
          { t: '持名与观想', d: ['佛号念诵计数', '十六观次第', '依报与正报庄严', '净土经典诵读', '生活中的正念'] },
          { t: '经典与祖师', d: ['无量寿经', '观无量寿经', '阿弥陀经', '往生论注', '昙鸾与善导'] },
        ].map(m => (
          <Card key={m.t} bodyClass="card-pad">
            <h4 style={{ fontFamily: 'var(--font-serif)', margin: '0 0 12px', fontSize: 15 }}>{m.t}</h4>
            {m.d.map(x => <div key={x} style={{ fontSize: 12, color: 'var(--ink-2)', padding: '4px 0', display: 'flex', gap: 7 }}><Check size={13} color="var(--jade)" style={{ flex: '0 0 13px', marginTop: 3 }} />{x}</div>)}
          </Card>
        ))}
      </div>
      <div className="disclaimer" style={{ marginTop: 18 }}><ShieldCheck size={16} style={{ flex: '0 0 16px', marginTop: 2 }} />
        <span>净土法门重在信、愿、行三资粮。平台不承诺任何往生结果，也不以打卡或数据代替个人的宗教实践、信心与临终关怀。</span></div>
    </>
  ),
  faxiang: () => (
    <>
      <SectionTitle>法相宗修学模块</SectionTitle>
      <div className="grid g3">
        {[
          { t: '名相基础', d: ['五位百法总说', '心法与心所法', '色法十一', '心不相应行法', '无为法六'] },
          { t: '识论体系', d: ['八识的结构', '阿赖耶识与种子', '末那识与我执', '三性三无性', '转识成智'] },
          { t: '观心应用', d: ['唯识观的入手', '情绪与种子熏习', '我执的觉察', '生活中的观心', '瑜伽师地论选读'] },
        ].map(m => (
          <Card key={m.t} bodyClass="card-pad">
            <h4 style={{ fontFamily: 'var(--font-serif)', margin: '0 0 12px', fontSize: 15 }}>{m.t}</h4>
            {m.d.map(x => <div key={x} style={{ fontSize: 12, color: 'var(--ink-2)', padding: '4px 0', display: 'flex', gap: 7 }}><Check size={13} color="var(--jade)" style={{ flex: '0 0 13px', marginTop: 3 }} />{x}</div>)}
          </Card>
        ))}
      </div>
      <div className="disclaimer" style={{ marginTop: 18 }}><ShieldCheck size={16} style={{ flex: '0 0 16px', marginTop: 2 }} />
        <span>唯识名相繁复，须依论典与师承准确理解。平台课程为入门导览与义理梳理，不作究竟解释的替代，也不以名相数量衡量修行深浅。</span></div>
    </>
  ),
  huayan: () => (
    <>
      <SectionTitle>华严宗修学模块</SectionTitle>
      <div className="grid g3">
        {[
          { t: '法界义理', d: ['法界缘起', '四法界', '十玄门', '六相圆融', '一即一切，一切即一'] },
          { t: '经典与祖师', d: ['大方广佛华严经', '十地经', '华严五教章', '华严金狮子章', '法界观门'] },
          { t: '行愿实践', d: ['普贤十大行愿', '善财童子五十三参', '回向众生', '圆融与次第', '生活中的华严'] },
        ].map(m => (
          <Card key={m.t} bodyClass="card-pad">
            <h4 style={{ fontFamily: 'var(--font-serif)', margin: '0 0 12px', fontSize: 15 }}>{m.t}</h4>
            {m.d.map(x => <div key={x} style={{ fontSize: 12, color: 'var(--ink-2)', padding: '4px 0', display: 'flex', gap: 7 }}><Check size={13} color="var(--jade)" style={{ flex: '0 0 13px', marginTop: 3 }} />{x}</div>)}
          </Card>
        ))}
      </div>
      <div className="disclaimer" style={{ marginTop: 18 }}><ShieldCheck size={16} style={{ flex: '0 0 16px', marginTop: 2 }} />
        <span>华严的圆融义理并不否定戒定慧与菩萨行的次第修学。平台仅作教义梳理与课程导航，不以理解圆融名相代替真实行持。</span></div>
    </>
  ),
  xinmi: () => (
    <>
      <SectionTitle>心密修学模块</SectionTitle>
      <div className="grid g3">
        {[
          { t: '传承与见地', d: ['大愚阿阇黎与印心宗', '王骧陆居士的弘传', '元音老人的开示', '以禅为体的正见', '心性与功夫的关系'] },
          { t: '行持与归趣', d: ['以密为用的原理', '持咒与观照的原则', '以净土为归', '日常生活中的观照', '发愿与回向'] },
          { t: '安全与依止', d: ['须依具德上师灌顶传承', '不提供自行修习程序', '修学态度与基础', '常见误区辨析', '师承与印证边界'] },
        ].map(m => (
          <Card key={m.t} bodyClass="card-pad">
            <h4 style={{ fontFamily: 'var(--font-serif)', margin: '0 0 12px', fontSize: 15 }}>{m.t}</h4>
            {m.d.map(x => <div key={x} style={{ fontSize: 12, color: 'var(--ink-2)', padding: '4px 0', display: 'flex', gap: 7 }}><Check size={13} color="var(--jade)" style={{ flex: '0 0 13px', marginTop: 3 }} />{x}</div>)}
          </Card>
        ))}
      </div>
      <div className="disclaimer" style={{ marginTop: 18 }}><ShieldCheck size={16} style={{ flex: '0 0 16px', marginTop: 2 }} />
        <span>心密属于密法体系。平台只提供源流、见地与行持原则的教学整理，不提供手印、咒语、仪轨等具体修习程序；相关内容须依具德上师灌顶传承与亲自指导，AI 不判定成就与印证。</span></div>
    </>
  ),
  bardo: () => (
    <>
      <SectionTitle>中阴成就修学模块</SectionTitle>
      <div className="grid g3">
        {[
          { t: '教义基础', d: ['中有与四种有', '死亡过程的身心变化', '中有期限与形态', '闻教得度的思想', '生命转换的正见'] },
          { t: '临终关怀', d: ['临终正念的原则', '助念的礼仪与方式', '亲友的角色支持', '尊重医疗与家属意愿', '避免恐惧的正确认知'] },
          { t: '安全与边界', d: ['须依具德上师指导', '不提供自行修习程序', '授权与传承前提', '常见误解澄清', 'AI 不作成就判断'] },
        ].map(m => (
          <Card key={m.t} bodyClass="card-pad">
            <h4 style={{ fontFamily: 'var(--font-serif)', margin: '0 0 12px', fontSize: 15 }}>{m.t}</h4>
            {m.d.map(x => <div key={x} style={{ fontSize: 12, color: 'var(--ink-2)', padding: '4px 0', display: 'flex', gap: 7 }}><Check size={13} color="var(--jade)" style={{ flex: '0 0 13px', marginTop: 3 }} />{x}</div>)}
          </Card>
        ))}
      </div>
      <div className="disclaimer" style={{ marginTop: 18 }}><ShieldCheck size={16} style={{ flex: '0 0 16px', marginTop: 2 }} />
        <span>中阴成就属密乘高阶内容。平台只整理教义、临终关怀与理论学习资料，不提供任何观想、仪轨或咒语的自行修习程序；具体修持须依具德上师灌顶传承与亲自指导，临终事务应尊重医疗建议与家属意愿。</span></div>
    </>
  ),
}

function PathDetail({ pathKey, onNavigate }: { pathKey: PathKey; onNavigate: Navigate }) {
  const path = paths.find(p => p.key === pathKey)!
  const Extra = extraContent[pathKey]
  return (
    <>
      <div className="hero" style={{ background: `linear-gradient(120deg, #1b3028, ${path.color} 180%)` }}>
        <div className="hero-eyebrow">{path.en}</div>
        <h1 className="hero-title">{path.name}</h1>
        <div className="hero-sub" style={{ fontSize: 14 }}>{path.slogan}　·　{path.desc}</div>
        <div className="hero-meta">
          <div className="hero-meta-item"><span className="n">{path.stages.length}</span><span className="l">修行阶次</span></div>
          <div className="hero-meta-item"><span className="n">{path.basis.split(' · ').length}</span><span className="l">经典依据</span></div>
          <div className="hero-meta-item"><span className="n">{path.goal}</span></div>
        </div>
      </div>

      <div className="grid g-side">
        <div>
          <SectionTitle>修行阶段</SectionTitle>
          <Card bodyClass="card-pad">
            <div className="stage-list">
              {path.stages.map((s, i) => (
                <div className={`stage-item ${i === 0 ? 'active' : ''}`} key={s.name}>
                  <div className="stage-dot" />
                  <div className="stage-name">{s.name} <span className="tag" style={{ marginLeft: 4 }}>第 {i + 1} 阶</span></div>
                  <div className="stage-desc">{s.desc}</div>
                  <div className="stage-courses">{s.courses.map(c => <span className="tag tag-outline" key={c}>{c}</span>)}</div>
                </div>
              ))}
            </div>
          </Card>
          <Extra />
        </div>
        <div>
          <SectionTitle>经典依据</SectionTitle>
          <Card bodyClass="card-pad">
            <div style={{ fontFamily: 'var(--font-serif)', lineHeight: 2, fontSize: 13 }}>{path.basis.split(' · ').map(b => <div key={b}>· {b}</div>)}</div>
          </Card>
          <SectionTitle>核心目标</SectionTitle>
          <Card bodyClass="card-pad">
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, color: path.color, lineHeight: 1.8 }}>{path.goal}</div>
          </Card>
          <SectionTitle>继续学习</SectionTitle>
          <Card bodyClass="card-pad">
            <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => onNavigate('courses')}>查看相关课程 <ChevronRight size={15} /></button>
            <button className="btn" style={{ width: '100%', marginTop: 10 }} onClick={() => onNavigate('library')}>进入经典图书馆</button>
            <button className="btn" style={{ width: '100%', marginTop: 10 }} onClick={() => onNavigate('daily')}>设置每日功课</button>
          </Card>
        </div>
      </div>
    </>
  )
}

export function ArhatPage({ onNavigate }: { onNavigate: Navigate }) { return <PathDetail pathKey="arhat" onNavigate={onNavigate} /> }
export function BodhisattvaPage({ onNavigate }: { onNavigate: Navigate }) { return <PathDetail pathKey="bodhisattva" onNavigate={onNavigate} /> }
export function VajrayanaPage({ onNavigate }: { onNavigate: Navigate }) { return <PathDetail pathKey="vajrayana" onNavigate={onNavigate} /> }
export function TiantaiPage({ onNavigate }: { onNavigate: Navigate }) { return <PathDetail pathKey="tiantai" onNavigate={onNavigate} /> }
export function PureLandPage({ onNavigate }: { onNavigate: Navigate }) { return <PathDetail pathKey="pureland" onNavigate={onNavigate} /> }
export function FaxiangPage({ onNavigate }: { onNavigate: Navigate }) { return <PathDetail pathKey="faxiang" onNavigate={onNavigate} /> }
export function ZenPage({ onNavigate }: { onNavigate: Navigate }) { return <PathDetail pathKey="zen" onNavigate={onNavigate} /> }
export function HuayanPage({ onNavigate }: { onNavigate: Navigate }) { return <PathDetail pathKey="huayan" onNavigate={onNavigate} /> }
export function XinmiPage({ onNavigate }: { onNavigate: Navigate }) { return <PathDetail pathKey="xinmi" onNavigate={onNavigate} /> }
export function BardoPage({ onNavigate }: { onNavigate: Navigate }) { return <PathDetail pathKey="bardo" onNavigate={onNavigate} /> }
